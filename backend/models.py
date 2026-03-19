from sqlalchemy import Column, Integer, String, Text, Date, TIMESTAMP, DECIMAL, Boolean, ARRAY, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())
    elo_rating = Column(Integer, default=1200)
    games_played = Column(Integer, default=0)
    account_status = Column(String(20), default="active")

    # Relationships
    games = relationship("Game", back_populates="user")
    training_plans = relationship("TrainingPlan", back_populates="user")
    progress = relationship("UserProgress", back_populates="user")
    insights = relationship("AIInsight", back_populates="user")

class Game(Base):
    __tablename__ = "games"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    pgn_text = Column(Text, nullable=False)
    white_player = Column(String(100))
    black_player = Column(String(100))
    result = Column(String(10))
    date_played = Column(Date)
    event = Column(String(255))
    site = Column(String(255))
    round = Column(String(50))
    created_at = Column(TIMESTAMP, server_default=func.now())
    analysis_status = Column(String(20), default="pending")
    total_moves = Column(Integer, default=0)

    # Relationships
    user = relationship("User", back_populates="games")
    moves = relationship("Move", back_populates="game", cascade="all, delete-orphan")
    analysis = relationship("Analysis", back_populates="game", cascade="all, delete-orphan")
    insights = relationship("AIInsight", back_populates="game", cascade="all, delete-orphan")

class Move(Base):
    __tablename__ = "moves"

    id = Column(Integer, primary_key=True, index=True)
    game_id = Column(Integer, ForeignKey("games.id"), nullable=False)
    move_number = Column(Integer, nullable=False)
    move_san = Column(String(20), nullable=False)
    move_uci = Column(String(10))
    fen_before = Column(Text, nullable=False)
    fen_after = Column(Text, nullable=False)
    time_spent = Column(Integer)
    created_at = Column(TIMESTAMP, server_default=func.now())

    # Relationships
    game = relationship("Game", back_populates="moves")
    analysis = relationship("Analysis", back_populates="move", cascade="all, delete-orphan")

class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)
    game_id = Column(Integer, ForeignKey("games.id"), nullable=False)
    move_id = Column(Integer, ForeignKey("moves.id"), nullable=False)
    engine_name = Column(String(50), default="Stockfish")
    engine_version = Column(String(20))
    depth = Column(Integer)
    evaluation = Column(DECIMAL(8, 2))
    best_move = Column(String(10))
    principal_variation = Column(Text)
    mate_in = Column(Integer)
    is_blunder = Column(Boolean, default=False)
    blunder_type = Column(String(50))
    created_at = Column(TIMESTAMP, server_default=func.now())

    # Relationships
    game = relationship("Game", back_populates="analysis")
    move = relationship("Move", back_populates="analysis")

class TrainingPlan(Base):
    __tablename__ = "training_plans"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)
    description = Column(Text)
    difficulty_level = Column(String(20), default="intermediate")
    focus_areas = Column(ARRAY(String))
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())
    is_active = Column(Boolean, default=True)

    # Relationships
    user = relationship("User", back_populates="training_plans")
    exercises = relationship("Exercise", back_populates="training_plan", cascade="all, delete-orphan")

class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True, index=True)
    training_plan_id = Column(Integer, ForeignKey("training_plans.id"), nullable=False)
    fen_position = Column(Text, nullable=False)
    solution_moves = Column(ARRAY(String))
    exercise_type = Column(String(50))
    difficulty = Column(Integer)
    explanation = Column(Text)
    created_at = Column(TIMESTAMP, server_default=func.now())
    times_attempted = Column(Integer, default=0)
    times_solved = Column(Integer, default=0)

    # Relationships
    training_plan = relationship("TrainingPlan", back_populates="exercises")
    progress = relationship("UserProgress", back_populates="exercise", cascade="all, delete-orphan")

class UserProgress(Base):
    __tablename__ = "user_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    exercise_id = Column(Integer, ForeignKey("exercises.id"), nullable=False)
    solved = Column(Boolean, default=False)
    time_taken = Column(Integer)
    attempts = Column(Integer, default=1)
    hints_used = Column(Integer, default=0)
    completed_at = Column(TIMESTAMP, server_default=func.now())

    # Relationships
    user = relationship("User", back_populates="progress")
    exercise = relationship("Exercise", back_populates="progress")

class AIInsight(Base):
    __tablename__ = "ai_insights"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    game_id = Column(Integer, ForeignKey("games.id"))
    insight_type = Column(String(50))
    category = Column(String(50))
    description = Column(Text, nullable=False)
    confidence_score = Column(DECIMAL(3, 2))
    created_at = Column(TIMESTAMP, server_default=func.now())

    # Relationships
    user = relationship("User", back_populates="insights")
    game = relationship("Game", back_populates="insights")