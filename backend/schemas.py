from typing import List, Optional
from pydantic import BaseModel
from datetime import date

# User schemas
class UserBase(BaseModel):
    username: str
    email: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    elo_rating: int
    games_played: int
    account_status: str
    created_at: str

    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Game schemas
class GameBase(BaseModel):
    pgn_text: str
    white_player: Optional[str] = None
    black_player: Optional[str] = None
    result: Optional[str] = None
    date_played: Optional[date] = None
    event: Optional[str] = None
    site: Optional[str] = None
    round: Optional[str] = None

class GameCreate(GameBase):
    pass

class GameResponse(GameBase):
    id: int
    user_id: int
    analysis_status: str
    total_moves: int
    created_at: str

    class Config:
        from_attributes = True

# Move schemas
class MoveResponse(BaseModel):
    id: int
    move_number: int
    move_san: str
    move_uci: Optional[str]
    fen_before: str
    fen_after: str
    time_spent: Optional[int]

    class Config:
        from_attributes = True

# Analysis schemas
class AnalysisResponse(BaseModel):
    id: int
    game_id: int
    move_id: int
    engine_name: str
    engine_version: Optional[str]
    depth: Optional[int]
    evaluation: Optional[float]
    best_move: Optional[str]
    principal_variation: Optional[str]
    mate_in: Optional[int]
    is_blunder: bool
    blunder_type: Optional[str]

    class Config:
        from_attributes = True

# Training schemas
class TrainingPlanBase(BaseModel):
    name: str
    description: Optional[str] = None
    difficulty_level: str = "intermediate"
    focus_areas: List[str] = []

class TrainingPlanCreate(TrainingPlanBase):
    pass

class TrainingPlanResponse(TrainingPlanBase):
    id: int
    user_id: int
    is_active: bool
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True

class ExerciseResponse(BaseModel):
    id: int
    training_plan_id: int
    fen_position: str
    solution_moves: List[str]
    exercise_type: str
    difficulty: int
    explanation: Optional[str]
    times_attempted: int
    times_solved: int

    class Config:
        from_attributes = True

# Progress schemas
class UserProgressResponse(BaseModel):
    id: int
    user_id: int
    exercise_id: int
    solved: bool
    time_taken: Optional[int]
    attempts: int
    hints_used: int
    completed_at: str

    class Config:
        from_attributes = True

# AI Insight schemas
class AIInsightResponse(BaseModel):
    id: int
    user_id: int
    game_id: Optional[int]
    insight_type: str
    category: str
    description: str
    confidence_score: Optional[float]

    class Config:
        from_attributes = True