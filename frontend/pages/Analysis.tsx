import React, { useState } from 'react';
import './Analysis.css';

const Analysis: React.FC = () => {
  const [selectedMove, setSelectedMove] = useState(1);

  const moves = [
    { number: 1, move: 'e4', evaluation: '+0.3', feedback: 'Good opening move' },
    { number: 2, move: 'e5', evaluation: '+0.2', feedback: 'Solid response' },
    { number: 3, move: 'Nf3', evaluation: '+0.4', feedback: 'Development with tempo' },
    { number: 4, move: 'Nc6', evaluation: '+0.3', feedback: 'Standard development' },
  ];

  return (
    <div className="analysis">
      <h1>Game Analysis</h1>
      <p className="subtitle">AI-powered analysis with move suggestions and feedback</p>

      <div className="analysis-container">
        <div className="analysis-board">
          <div className="board-placeholder">
            Chess Board - Move Analysis
          </div>
        </div>

        <div className="analysis-panel">
          <div className="evaluation">
            <h3>Position Evaluation</h3>
            <div className="eval-bar">
              <div className="eval-fill" style={{ width: '55%' }}>
                <span className="eval-text">+0.3</span>
              </div>
            </div>
            <p className="eval-description">Slightly better for White</p>
          </div>

          <div className="ai-analysis">
            <h3>AI Analysis</h3>
            <div className="best-move">
              <span className="label">Best Move:</span>
              <span className="move-notation">Nf3</span>
            </div>
            <div className="best-move">
              <span className="label">Best Continuation:</span>
              <span className="move-notation">1. e4 e5 2. Nf3 Nc6</span>
            </div>
          </div>

          <div className="suggestions">
            <h3>Improvement Areas</h3>
            <ul className="suggestion-list">
              <li>Work on middle game positioning</li>
              <li>Improve calculation depth</li>
              <li>Practice pawn endgames</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="moves-analysis">
        <h2>Move-by-Move Analysis</h2>
        <div className="moves-list">
          {moves.map((move) => (
            <div
              key={move.number}
              className={`move-item ${selectedMove === move.number ? 'active' : ''}`}
              onClick={() => setSelectedMove(move.number)}
            >
              <div className="move-header">
                <span className="move-number">{move.number}.</span>
                <span className="move-notation">{move.move}</span>
                <span className="move-eval">{move.evaluation}</span>
              </div>
              <p className="move-feedback">{move.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analysis;
