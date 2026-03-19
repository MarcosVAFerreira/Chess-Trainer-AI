import chess
import stockfish
from typing import List

from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..models import User, Game, Move, Analysis
from ..schemas import AnalysisResponse
from ..routers.auth import get_current_user

router = APIRouter()

def analyze_game_background(game_id: int, db: Session):
    """Background task to analyze a game with Stockfish"""
    try:
        # Get game and moves
        game = db.query(Game).filter(Game.id == game_id).first()
        if not game:
            return

        moves = db.query(Move).filter(Move.game_id == game_id).order_by(Move.move_number).all()

        # Initialize Stockfish
        engine = stockfish.Stockfish(path=settings.STOCKFISH_PATH)
        engine.set_depth(settings.ANALYSIS_DEPTH)

        # Analyze each position
        board = chess.Board()

        for move in moves:
            # Set position before the move
            board.set_fen(move.fen_before)

            # Get engine evaluation
            engine.set_fen_position(move.fen_before)
            evaluation = engine.get_evaluation()

            # Get best move
            best_move = engine.get_best_move()

            # Get principal variation (best line)
            pv = engine.get_top_moves(3)  # Get top 3 moves

            # Determine if it's a blunder (simplified logic)
            is_blunder = False
            blunder_type = None

            if evaluation and evaluation["type"] == "cp":
                score = evaluation["value"]
                if abs(score) > 300:  # More than 3 pawns lost
                    is_blunder = True
                    blunder_type = "tactical" if abs(score) > 500 else "positional"

            # Store analysis
            analysis = Analysis(
                game_id=game_id,
                move_id=move.id,
                engine_name="Stockfish",
                engine_version=engine.get_stockfish_version(),
                depth=settings.ANALYSIS_DEPTH,
                evaluation=evaluation["value"] if evaluation else None,
                best_move=best_move,
                principal_variation=str(pv) if pv else None,
                mate_in=evaluation.get("mate") if evaluation and evaluation["type"] == "mate" else None,
                is_blunder=is_blunder,
                blunder_type=blunder_type
            )

            db.add(analysis)

            # Make the move for next position
            if move.move_uci:
                board.push_uci(move.move_uci)

        # Update game status
        game.analysis_status = "completed"
        db.commit()

    except Exception as e:
        # Update game status to failed
        game = db.query(Game).filter(Game.id == game_id).first()
        if game:
            game.analysis_status = "failed"
            db.commit()

@router.post("/{game_id}/analyze")
async def start_game_analysis(
    game_id: int,
    background_tasks: BackgroundTasks,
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

    if game.analysis_status == "analyzing":
        raise HTTPException(status_code=400, detail="Game is already being analyzed")

    # Update status and start background analysis
    game.analysis_status = "analyzing"
    db.commit()

    background_tasks.add_task(analyze_game_background, game_id, db)

    return {"message": "Analysis started", "game_id": game_id}

@router.get("/{game_id}", response_model=List[AnalysisResponse])
async def get_game_analysis(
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

    analysis = db.query(Analysis).filter(Analysis.game_id == game_id).all()
    return analysis

@router.get("/{game_id}/moves/{move_id}", response_model=AnalysisResponse)
async def get_move_analysis(
    game_id: int,
    move_id: int,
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

    analysis = db.query(Analysis).filter(
        Analysis.game_id == game_id,
        Analysis.move_id == move_id
    ).first()

    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")

    return analysis