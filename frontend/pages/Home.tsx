import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to Chess Trainer AI</h1>
        <p>Master chess with AI-powered learning and analysis</p>
        <div className="hero-buttons">
          <Link to="/play" className="btn-primary">Start Playing</Link>
          <Link to="/learn" className="btn-secondary">Learn Now</Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Study Materials</h3>
            <p>Learn openings, tactics, endgames, and strategy from expert lessons</p>
            <Link to="/learn" className="feature-link">Explore →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🧩</div>
            <h3>Puzzle Training</h3>
            <p>Solve daily puzzles to improve your tactical skills</p>
            <Link to="/puzzles" className="feature-link">Start Solving →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Play vs Computer</h3>
            <p>Challenge the AI at different difficulty levels</p>
            <Link to="/play" className="feature-link">Play Now →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Game Analysis</h3>
            <p>Get AI feedback on your moves and learn from mistakes</p>
            <Link to="/analysis" className="feature-link">Analyze →</Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <h2>Your Progress</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">142</div>
            <div className="stat-label">Puzzles Solved</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">1650</div>
            <div className="stat-label">Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">5</div>
            <div className="stat-label">Day Streak</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">89%</div>
            <div className="stat-label">Success Rate</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
