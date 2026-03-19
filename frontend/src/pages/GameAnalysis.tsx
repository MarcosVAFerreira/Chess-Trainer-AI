import React, { useState } from 'react';
import { Chessboard } from 'react-chessboard';

const GameAnalysis: React.FC = () => {
  const [position, setPosition] = useState('start');
  const [selectedMove, setSelectedMove] = useState<number | null>(null);

  // Mock game data
  const mockMoves = [
    { number: 1, white: 'e4', black: 'e5', evaluation: 0.2 },
    { number: 2, white: 'Nf3', black: 'Nc6', evaluation: 0.1 },
    { number: 3, white: 'Bb5', black: 'a6', evaluation: -0.3 },
    { number: 4, white: 'Ba4', black: 'Nf6', evaluation: 0.0 },
    { number: 5, white: 'O-O', black: 'Be7', evaluation: 0.2 },
  ];

  const handleMoveClick = (moveIndex: number) => {
    setSelectedMove(moveIndex);
    // TODO: Update board position based on move
  };

  return (
    <div>
      <h2>Game Analysis</h2>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        <div className="chessboard-container">
          <Chessboard
            position={position}
            boardWidth={400}
            arePiecesDraggable={false}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Upload Game</h3>
            <div className="form-group">
              <input type="file" accept=".pgn" />
            </div>
            <button className="btn">Analyze Game</button>
          </div>

          <div className="card">
            <h3>Move Analysis</h3>
            <div className="move-list">
              {mockMoves.map((move, index) => (
                <div
                  key={index}
                  className={`move-item ${selectedMove === index ? 'selected' : ''}`}
                  onClick={() => handleMoveClick(index)}
                >
                  {move.number}. {move.white} {move.black}
                </div>
              ))}
            </div>
          </div>

          {selectedMove !== null && (
            <div className="analysis-panel">
              <h4>Analysis for Move {mockMoves[selectedMove].number}</h4>
              <p><strong>Evaluation:</strong> {mockMoves[selectedMove].evaluation}</p>
              <p><strong>Best Move:</strong> Suggested improvement</p>
              <p><strong>Principal Variation:</strong> Best line continuation</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameAnalysis;