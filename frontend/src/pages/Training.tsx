import React, { useState, useEffect } from 'react';
import { getExercises } from '../services/api';

const Training: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [exercises, setExercises] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadExercises = async () => {
      try {
        const res = await getExercises();
        setExercises(res.data);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.detail || 'Unable to load exercises');
      }
    };

    loadExercises();
  }, []);

  const filteredExercises = selectedDifficulty === 'all'
    ? exercises
    : exercises.filter(ex => ex.difficulty === selectedDifficulty);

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

      {error && <div className="card" style={{ borderColor: 'red' }}>{error}</div>}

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
              <h4>{exercise.exercise_type || 'Exercise'} #{exercise.id}</h4>
              <span className={`exercise-difficulty ${getDifficultyClass(exercise.difficulty)}`}>
                {exercise.difficulty}
              </span>
            </div>
            <p><strong>Description:</strong> {exercise.explanation || 'No description'}</p>
            <button className="btn">Start Exercise</button>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Your Progress</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div>
            <strong>Exercises Loaded:</strong> {exercises.length}
          </div>
          <div>
            <strong>Success Rate:</strong> 0% (mock)
          </div>
          <div>
            <strong>Current Streak:</strong> 0 (mock)
          </div>
          <div>
            <strong>Best Score:</strong> 0% (mock)
          </div>
        </div>
      </div>
    </div>
  );
};

export default Training;