import openai
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..models import User, Game, Analysis, AIInsight
from ..schemas import AIInsightResponse
from ..routers.auth import get_current_user

router = APIRouter()

def generate_game_insights(game: Game, analysis: List[Analysis], db: Session) -> List[AIInsight]:
    """Generate AI insights for a game using OpenAI"""
    if not settings.OPENAI_API_KEY:
        return []

    try:
        # Prepare game summary
        game_summary = f"""
        Game: {game.white_player} vs {game.black_player}
        Result: {game.result}
        Total moves: {game.total_moves}

        Analysis summary:
        """

        blunders = [a for a in analysis if a.is_blunder]
        game_summary += f"Blunders found: {len(blunders)}\n"

        if blunders:
            game_summary += "Blunder types: " + ", ".join([b.blunder_type for b in blunders if b.blunder_type]) + "\n"

        # Calculate average evaluation
        evaluations = [a.evaluation for a in analysis if a.evaluation is not None]
        if evaluations:
            avg_eval = sum(evaluations) / len(evaluations)
            game_summary += f"Average position evaluation: {avg_eval:.2f}\n"

        # Use OpenAI to generate insights
        client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)

        prompt = f"""
        Analyze this chess game and provide 3-5 key insights for the player.
        Focus on:
        1. Strengths and weaknesses
        2. Common mistakes or patterns
        3. Areas for improvement
        4. Tactical or strategic recommendations

        Game Summary:
        {game_summary}

        Provide insights in a structured format with categories like:
        - Opening/Middlegame/Endgame
        - Tactics/Strategy
        - Time management
        - Pattern recognition

        Each insight should include a confidence score (0.0-1.0) and be actionable.
        """

        response = client.chat.completions.create(
            model=settings.OPENAI_MODEL,
            messages=[
                {"role": "system", "content": "You are a chess coach providing detailed analysis and training recommendations."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=1000,
            temperature=0.7
        )

        insights_text = response.choices[0].message.content

        # Parse insights (simplified - in production you'd want better parsing)
        insights = []

        # Create insights from the response
        insight = AIInsight(
            user_id=game.user_id,
            game_id=game.id,
            insight_type="game_analysis",
            category="overall",
            description=insights_text,
            confidence_score=0.85
        )

        insights.append(insight)

        return insights

    except Exception as e:
        print(f"Error generating AI insights: {e}")
        return []

@router.post("/insights/{game_id}")
async def generate_game_insights_endpoint(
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

    if game.analysis_status != "completed":
        raise HTTPException(status_code=400, detail="Game analysis must be completed first")

    # Get analysis data
    analysis = db.query(Analysis).filter(Analysis.game_id == game_id).all()

    # Generate insights
    insights = generate_game_insights(game, analysis, db)

    # Save insights
    for insight in insights:
        db.add(insight)

    db.commit()

    return {"message": f"Generated {len(insights)} insights", "game_id": game_id}

@router.get("/insights", response_model=List[AIInsightResponse])
async def get_user_insights(
    game_id: int = None,
    category: str = None,
    limit: int = 20,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(AIInsight).filter(AIInsight.user_id == current_user.id)

    if game_id:
        query = query.filter(AIInsight.game_id == game_id)

    if category:
        query = query.filter(AIInsight.category == category)

    insights = query.order_by(AIInsight.created_at.desc()).limit(limit).all()
    return insights

@router.get("/insights/{insight_id}", response_model=AIInsightResponse)
async def get_insight(
    insight_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    insight = db.query(AIInsight).filter(
        AIInsight.id == insight_id,
        AIInsight.user_id == current_user.id
    ).first()

    if not insight:
        raise HTTPException(status_code=404, detail="Insight not found")

    return insight