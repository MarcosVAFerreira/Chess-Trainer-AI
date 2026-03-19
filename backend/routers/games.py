import chess.pgn
from io import StringIO
from typing import List
from datetime import date

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User, Game, Move
from ..schemas import GameCreate, GameResponse, MoveResponse
from ..routers.auth import get_current_user

router = APIRouter()

@router.post("/upload", response_model=GameResponse)
async def upload_game(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Read PGN content
    content = await file.read()
    pgn_text = content.decode("utf-8")

    try:
        # Parse PGN
        pgn = StringIO(pgn_text)
        game = chess.pgn.read_game(pgn)

        if game is None:
            raise HTTPException(status_code=400, detail="Invalid PGN format")

        # Extract game info
        headers = game.headers
        white_player = headers.get("White", "")
        black_player = headers.get("Black", "")
        result = headers.get("Result", "")
        event = headers.get("Event", "")
        site = headers.get("Site", "")
        round_num = headers.get("Round", "")
        date_played = headers.get("Date", "")

        # Parse date if available
        parsed_date = None
        if date_played and date_played != "?":
            try:
                parsed_date = date.fromisoformat(date_played.replace(".", "-"))
            except:
                parsed_date = None

        # Create game record
        db_game = Game(
            user_id=current_user.id,
            pgn_text=pgn_text,
            white_player=white_player,
            black_player=black_player,
            result=result,
            date_played=parsed_date,
            event=event,
            site=site,
            round=round_num
        )

        db.add(db_game)
        db.commit()
        db.refresh(db_game)

        # Parse and store moves
        board = game.board()
        move_number = 1

        for move in game.mainline_moves():
            fen_before = board.fen()
            board.push(move)
            fen_after = board.fen()

            # Convert to SAN and UCI
            move_san = board.san(move)
            move_uci = move.uci()

            db_move = Move(
                game_id=db_game.id,
                move_number=move_number,
                move_san=move_san,
                move_uci=move_uci,
                fen_before=fen_before,
                fen_after=fen_after
            )

            db.add(db_move)
            move_number += 1

        db.commit()

        # Update total moves
        db_game.total_moves = move_number - 1
        db.commit()

        return db_game

    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error parsing PGN: {str(e)}")

@router.get("/", response_model=List[GameResponse])
async def get_user_games(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    games = db.query(Game).filter(Game.user_id == current_user.id).all()
    return games

@router.get("/{game_id}", response_model=GameResponse)
async def get_game(
    game_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    game = db.query(Game).filter(
        Game.id == game_id,
        Game.user_id == current_user.id
    ).first()

    if not game:
        raise HTTPException(status_code=404, detail="Game not found")

    return game

@router.get("/{game_id}/moves", response_model=List[MoveResponse])
async def get_game_moves(
    game_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify game ownership
    game = db.query(Game).filter(
        Game.id == game_id,
        Game.user_id == current_user.id
    ).first()

    if not game:
        raise HTTPException(status_code=404, detail="Game not found")

    moves = db.query(Move).filter(Move.game_id == game_id).order_by(Move.move_number).all()
    return moves