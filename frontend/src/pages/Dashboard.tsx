import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGames, getInsights, getExercises } from '../services/api';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalGames: 0,
    gamesAnalyzed: 0,
    currentElo: 1200,
    exercisesCompleted: 0
  });
  const [insights, setInsights] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [gamesRes, insightsRes, exercisesRes] = await Promise.all([
          getGames(),
          getInsights(),
          getExercises()
        ]);

        const gamesData = gamesRes.data;
        const insightsData = insightsRes.data;
        const exercisesData = exercisesRes.data;

        const analyzedGames = gamesData.filter((g: any) => g.analysis_status === 'completed');

        setStats({
          totalGames: gamesData.length,
          gamesAnalyzed: analyzedGames.length,
          currentElo: 1450, // in future, fetch real rating from /auth/me
          exercisesCompleted: exercisesData.filter((e: any) => e.times_solved >= 1).length
        });

        setInsights(insightsData.map((item: any) => item.description));
        setError(null);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.detail || 'Could not load dashboard metrics');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="dashboard">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="card">
        <h3>Welcome to Chess Trainer AI</h3>
        <p>Your personal chess improvement platform powered by AI and deep analysis.</p>
        <div style={{ marginTop: '1rem' }}>
          <button className="btn" onClick={() => navigate('/analysis')}>Upload New Game</button>
          <button className="btn btn-secondary" style={{ marginLeft: '1rem' }} onClick={() => navigate('/training')}>Start Training</button>
        </div>
      </div>

      {error && <div className="card" style={{ borderColor: 'red' }}>{error}</div>}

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
        {insights.length > 0 ? (
          insights.slice(0, 3).map((insight, idx) => (
            <p key={idx}>{insight}</p>
          ))
        ) : (
          <p>No AI insights yet. Run analysis on a game to get personalized hints.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;