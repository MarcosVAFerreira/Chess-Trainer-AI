import React, { useState } from 'react';

const Training: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedExercise, setSelectedExercise] = useState<any | null>(null);

  // Mock exercises data
  const mockExercises = [
    {
      id: 1,
      exercise_type: 'Endgame',
      difficulty: 'easy',
      explanation: 'King and Pawn vs King - Basic technique',
      fen: 'k7/p7/8/8/8/8/K6P/8 w - - 0 1',
    },
    {
      id: 2,
      exercise_type: 'Tactics',
      difficulty: 'medium',
      explanation: 'Find the winning move in 3 moves',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 4 4',
    },
    {
      id: 3,
      exercise_type: 'Opening',
      difficulty: 'easy',
      explanation: 'Ruy Lopez - Spanish Opening main line',
      fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    },
    {
      id: 4,
      exercise_type: 'Tactics',
      difficulty: 'hard',
      explanation: 'Complex position - Find the best continuation',
      fen: '4k3/pp3ppp/2nqbn2/3p4/3P4/2N1PN2/PP2BPPP/R2Q1RK1 w - - 0 1',
    },
    {
      id: 5,
      exercise_type: 'Endgame',
      difficulty: 'hard',
      explanation: 'Rook Endgame - Lucena position',
      fen: '8/8/8/8/8/1K6/1P6/r6k w - - 0 1',
    },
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
          <div
            key={exercise.id}
            className="exercise-card"
            onClick={() => setSelectedExercise(exercise)}
            style={{
              cursor: 'pointer',
              backgroundColor: selectedExercise?.id === exercise.id ? '#f0f0f0' : 'white'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4>{exercise.exercise_type} #{exercise.id}</h4>
              <span className={`exercise-difficulty ${getDifficultyClass(exercise.difficulty)}`}>
                {exercise.difficulty}
              </span>
            </div>
            <p><strong>Description:</strong> {exercise.explanation}</p>
            <button className="btn">Start Exercise</button>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Your Progress</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div>
            <strong>Exercises Completed:</strong> 5
          </div>
          <div>
            <strong>Success Rate:</strong> 80%
          </div>
          <div>
            <strong>Current Streak:</strong> 3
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
