import React, { useState } from 'react';

const Training: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  // Mock exercises data
  const mockExercises = [
    {
      id: 1,
      title: 'Mate in 2',
      difficulty: 'medium',
      type: 'tactics',
      description: 'Find the checkmate in 2 moves'
    },
    {
      id: 2,
      title: 'Pin the Knight',
      difficulty: 'easy',
      type: 'tactics',
      description: 'Use a pin to win material'
    },
    {
      id: 3,
      title: 'Endgame Technique',
      difficulty: 'hard',
      type: 'endgame',
      description: 'Convert a winning endgame'
    },
    {
      id: 4,
      title: 'Opening Principles',
      difficulty: 'easy',
      type: 'strategy',
      description: 'Develop pieces and control center'
    }
  ];

  const filteredExercises = selectedDifficulty === 'all'
    ? mockExercises
    : mockExercises.filter(ex => ex.difficulty === selectedDifficulty);

  const getDifficultyClass = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'difficulty-easy';
      case 'medium': return 'difficulty-medium';
      case 'hard': return 'difficulty-hard';
      default: return '';
    }
  };

  return (
    <div>
      <h2>Training Exercises</h2>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Filter Exercises</h3>
        <div className="form-group">
          <label>Difficulty:</label>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            <option value="all">All Levels</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div>
        <h3>Available Exercises ({filteredExercises.length})</h3>
        {filteredExercises.map(exercise => (
          <div key={exercise.id} className="exercise-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4>{exercise.title}</h4>
              <span className={`exercise-difficulty ${getDifficultyClass(exercise.difficulty)}`}>
                {exercise.difficulty}
              </span>
            </div>
            <p><strong>Type:</strong> {exercise.type}</p>
            <p>{exercise.description}</p>
            <button className="btn">Start Exercise</button>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Your Progress</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div>
            <strong>Exercises Completed:</strong> 23
          </div>
          <div>
            <strong>Success Rate:</strong> 78%
          </div>
          <div>
            <strong>Current Streak:</strong> 5
          </div>
          <div>
            <strong>Best Score:</strong> 95%
          </div>
        </div>
      </div>
    </div>
  );
};

export default Training;