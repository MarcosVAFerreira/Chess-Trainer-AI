import React, { useState } from 'react';
import './Puzzles.css';

interface Puzzle {
  id: number;
  title: string;
  difficulty: string;
  theme: string;
  rating: number;
  solved: boolean;
}

const Puzzles: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedTheme, setSelectedTheme] = useState('all');

  const puzzles: Puzzle[] = [
    {
      id: 1,
      title: 'Winning Combination',
      difficulty: 'easy',
      theme: 'Tactics',
      rating: 1200,
      solved: true,
    },
    {
      id: 2,
      title: 'Back Rank Mate',
      difficulty: 'medium',
      theme: 'Tactics',
      rating: 1400,
      solved: false,
    },
    {
      id: 3,
      title: 'Pinned Knight',
      difficulty: 'easy',
      theme: 'Tactics',
      rating: 1100,
      solved: true,
    },
    {
      id: 4,
      title: 'Rook Sacrifice',
      difficulty: 'hard',
      theme: 'Tactics',
      rating: 1600,
      solved: false,
    },
    {
      id: 5,
      title: 'King and Pawn',
      difficulty: 'medium',
      theme: 'Endgame',
      rating: 1300,
      solved: false,
    },
    {
      id: 6,
      title: 'Queening Technique',
      difficulty: 'hard',
      theme: 'Endgame',
      rating: 1550,
      solved: false,
    },
  ];

  const filteredPuzzles = puzzles.filter(p => {
    const difficultyMatch = selectedDifficulty === 'all' || p.difficulty === selectedDifficulty;
    const themeMatch = selectedTheme === 'all' || p.theme === selectedTheme;
    return difficultyMatch && themeMatch;
  });

  const solvedCount = puzzles.filter(p => p.solved).length;
  const totalCount = puzzles.length;
  const successRate = Math.round((solvedCount / totalCount) * 100);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'hard': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="puzzles">
      <h1>Daily Puzzles</h1>
      <p className="subtitle">Improve your tactics with daily challenges</p>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Solved Today</span>
          <span className="stat-value">{solvedCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Success Rate</span>
          <span className="stat-value">{successRate}%</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Rating</span>
          <span className="stat-value">1450</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Streak</span>
          <span className="stat-value">7 days</span>
        </div>
      </div>

      <div className="filters-container">
        <div className="filter-group">
          <label>Difficulty:</label>
          <div className="filter-buttons">
            {['all', 'easy', 'medium', 'hard'].map(level => (
              <button
                key={level}
                className={`filter-btn ${selectedDifficulty === level ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(level)}
              >
                {level === 'all' ? 'All' : level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Theme:</label>
          <div className="filter-buttons">
            {['all', 'Tactics', 'Endgame'].map(theme => (
              <button
                key={theme}
                className={`filter-btn ${selectedTheme === theme ? 'active' : ''}`}
                onClick={() => setSelectedTheme(theme)}
              >
                {theme === 'all' ? 'All' : theme}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="puzzles-grid">
        {filteredPuzzles.map(puzzle => (
          <div key={puzzle.id} className={`puzzle-card ${puzzle.solved ? 'solved' : ''}`}>
            <div className="puzzle-header">
              <h3>{puzzle.title}</h3>
              {puzzle.solved && <span className="solved-badge">✓</span>}
            </div>

            <div className="puzzle-meta">
              <span
                className="difficulty-badge"
                style={{ backgroundColor: getDifficultyColor(puzzle.difficulty) }}
              >
                {puzzle.difficulty}
              </span>
              <span className="theme-badge">{puzzle.theme}</span>
            </div>

            <div className="puzzle-rating">
              <span>Rating:</span>
              <strong>{puzzle.rating}</strong>
            </div>

            <button className="btn-solve">
              {puzzle.solved ? 'Review' : 'Solve'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Puzzles;
