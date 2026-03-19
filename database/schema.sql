-- Chess Trainer AI Database Schema

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    elo_rating INTEGER DEFAULT 1200,
    games_played INTEGER DEFAULT 0,
    account_status VARCHAR(20) DEFAULT 'active'
);

-- Games table
CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    pgn_text TEXT NOT NULL,
    white_player VARCHAR(100),
    black_player VARCHAR(100),
    result VARCHAR(10), -- 1-0, 0-1, 1/2-1/2
    date_played DATE,
    event VARCHAR(255),
    site VARCHAR(255),
    round VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    analysis_status VARCHAR(20) DEFAULT 'pending', -- pending, analyzing, completed, failed
    total_moves INTEGER DEFAULT 0
);

-- Moves table
CREATE TABLE moves (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    move_number INTEGER NOT NULL,
    move_san VARCHAR(20) NOT NULL, -- Standard Algebraic Notation
    move_uci VARCHAR(10), -- Universal Chess Interface notation
    fen_before TEXT NOT NULL, -- FEN position before move
    fen_after TEXT NOT NULL, -- FEN position after move
    time_spent INTEGER, -- Time spent on move in milliseconds
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analysis table
CREATE TABLE analysis (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    move_id INTEGER REFERENCES moves(id) ON DELETE CASCADE,
    engine_name VARCHAR(50) DEFAULT 'Stockfish',
    engine_version VARCHAR(20),
    depth INTEGER,
    evaluation DECIMAL(8,2), -- Centipawn evaluation
    best_move VARCHAR(10), -- UCI notation
    principal_variation TEXT, -- Best line continuation
    mate_in INTEGER, -- If mate is found, number of moves
    is_blunder BOOLEAN DEFAULT FALSE,
    blunder_type VARCHAR(50), -- tactical, positional, time_management
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Training plans table
CREATE TABLE training_plans (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    difficulty_level VARCHAR(20) DEFAULT 'intermediate', -- beginner, intermediate, advanced
    focus_areas TEXT[], -- Array of areas: tactics, endgame, openings, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

-- Exercises table
CREATE TABLE exercises (
    id SERIAL PRIMARY KEY,
    training_plan_id INTEGER REFERENCES training_plans(id) ON DELETE CASCADE,
    fen_position TEXT NOT NULL,
    solution_moves TEXT[], -- Array of correct moves in UCI
    exercise_type VARCHAR(50), -- mate_in_2, tactical, positional
    difficulty INTEGER, -- 1-10 scale
    explanation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    times_attempted INTEGER DEFAULT 0,
    times_solved INTEGER DEFAULT 0
);

-- User progress table
CREATE TABLE user_progress (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    exercise_id INTEGER REFERENCES exercises(id) ON DELETE CASCADE,
    solved BOOLEAN DEFAULT FALSE,
    time_taken INTEGER, -- Time in seconds
    attempts INTEGER DEFAULT 1,
    hints_used INTEGER DEFAULT 0,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AI insights table
CREATE TABLE ai_insights (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    insight_type VARCHAR(50), -- strength, weakness, pattern
    category VARCHAR(50), -- tactics, strategy, time_management
    description TEXT NOT NULL,
    confidence_score DECIMAL(3,2), -- 0.00 to 1.00
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_games_user_id ON games(user_id);
CREATE INDEX idx_moves_game_id ON moves(game_id);
CREATE INDEX idx_analysis_game_id ON analysis(game_id);
CREATE INDEX idx_analysis_move_id ON analysis(move_id);
CREATE INDEX idx_training_plans_user_id ON training_plans(user_id);
CREATE INDEX idx_exercises_training_plan_id ON exercises(training_plan_id);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_ai_insights_user_id ON ai_insights(user_id);

-- Triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_training_plans_updated_at BEFORE UPDATE ON training_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
