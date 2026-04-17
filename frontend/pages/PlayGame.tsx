import React, { useState } from 'react';
import './PlayGame.css';

const PlayGame: React.FC = () => {
  const [difficulty, setDifficulty] = useState('intermediate');
  const [gameStarted, setGameStarted] = useState(false);

  const handleStartGame = () => {
    setGameStarted(true);
  };

  const handleNewGame = () => {
    setGameStarted(false);
  };

  if (!gameStarted) {
    return (
      <div className="play-game">
        <h1>Play vs Computer</h1>
        
        <div className="setup-container">
          <div className="setup-card">
            <h2>Game Settings</h2>
            
            <div className="setting-group">
              <label>Select Difficulty:</label>
              <div className="difficulty-options">
                {['beginner', 'intermediate', 'advanced', 'expert'].map(level => (
                  <button
                    key={level}
                    className={`difficulty-option ${difficulty === level ? 'selected' : ''}`}
                    onClick={() => setDifficulty(level)}
                  >
                    <span className="level-icon">
                      {level === 'beginner' && '♟️'}
                      {level === 'intermediate' && '♗'}
                      {level === 'advanced' && '♕'}
                      {level === 'expert' && '♔'}
                    </span>
                    <span>{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-group">
              <label>Time Control:</label>
              <select className="time-select">
                <option>5 minutes</option>
                <option>10 minutes</option>
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>Unlimited</option>
              </select>
            </div>

            <div className="setting-group">
              <label>Play as:</label>
              <div className="color-options">
                <button className="color-option white">White</button>
                <button className="color-option black">Black</button>
              </div>
            </div>

            <button className="btn-start-game" onClick={handleStartGame}>
              Start Game
            </button>
          </div>

          <div className="info-card">
            <h3>Game Stats</h3>
            <div className="stat">
              <span>Games Played</span>
              <strong>24</strong>
            </div>
            <div className="stat">
              <span>Win Rate</span>
              <strong>45%</strong>
            </div>
            <div className="stat">
              <span>Average Rating</span>
              <strong>1650</strong>
            </div>
            <div className="stat">
              <span>Best Game</span>
              <strong>2100</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="play-game">
      <h1>Game in Progress</h1>
      
      <div className="game-container">
        <div className="board-area">
          <div className="chessboard">
            <div className="board-placeholder">
              Chess Board Component Will Be Here
            </div>
          </div>
        </div>

        <div className="game-panel">
          <div className="player-info">
            <div className="player">
              <span className="player-name">Computer</span>
              <span className="player-rating">1800</span>
            </div>
            <div className="player-divider">vs</div>
            <div className="player">
              <span className="player-name">You</span>
              <span className="player-rating">1650</span>
            </div>
          </div>

          <div className="move-list">
            <h3>Moves</h3>
            <div className="moves">
              <div className="move">1. e4 e5</div>
              <div className="move">2. Nf3 Nc6</div>
            </div>
          </div>

          <button className="btn-resign" onClick={handleNewGame}>
            New Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayGame;
