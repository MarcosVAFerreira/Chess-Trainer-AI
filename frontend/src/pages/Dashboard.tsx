import React, { useState, useEffect } from 'react';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalGames: 0,
    gamesAnalyzed: 0,
    currentElo: 1200,
    exercisesCompleted: 0
  });

  useEffect(() => {
    // TODO: Fetch user stats from API
    // For now, using mock data
    setStats({
      totalGames: 15,
      gamesAnalyzed: 8,
      currentElo: 1450,
      exercisesCompleted: 23
    });
  }, []);

  return (
    <div className="dashboard">
      <div className="card">
        <h3>Welcome to Chess Trainer AI</h3>
        <p>Your personal chess improvement platform powered by AI and deep analysis.</p>
        <div style={{ marginTop: '1rem' }}>
          <button className="btn">Upload New Game</button>
          <button className="btn btn-secondary" style={{ marginLeft: '1rem' }}>Start Training</button>
        </div>
      </div>

      <div className="card">
        <h3>Your Statistics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <strong>Total Games:</strong> {stats.totalGames}
          </div>
          <div>
            <strong>Games Analyzed:</strong> {stats.gamesAnalyzed}
          </div>
          <div>
            <strong>Current Rating:</strong> {stats.currentElo}
          </div>
          <div>
            <strong>Exercises Done:</strong> {stats.exercisesCompleted}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Recent Activity</h3>
        <ul style={{ textAlign: 'left', paddingLeft: '1rem' }}>
          <li>Analyzed game vs Computer (2 hours ago)</li>
          <li>Completed tactical exercise (5 hours ago)</li>
          <li>Uploaded tournament game (1 day ago)</li>
        </ul>
      </div>

      <div className="card">
        <h3>AI Insights</h3>
        <p>Your biggest improvement area is tactical awareness. Focus on calculating variations more deeply.</p>
        <p>You're strong in endgames but could work on opening principles.</p>
      </div>
    </div>
  );
};

export default Dashboard;