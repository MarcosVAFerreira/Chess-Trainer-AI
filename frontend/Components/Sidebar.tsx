import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3 className="nav-title">Learning</h3>
            <Link
              to="/learn"
              className={`nav-item ${isActive('/learn') ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-icon">📚</span>
              <span>Study Materials</span>
            </Link>
            <Link
              to="/puzzles"
              className={`nav-item ${isActive('/puzzles') ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-icon">🧩</span>
              <span>Puzzles</span>
            </Link>
          </div>

          <div className="nav-section">
            <h3 className="nav-title">Practice</h3>
            <Link
              to="/play"
              className={`nav-item ${isActive('/play') ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-icon">🎮</span>
              <span>Play vs Computer</span>
            </Link>
            <Link
              to="/analysis"
              className={`nav-item ${isActive('/analysis') ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-icon">🔍</span>
              <span>Game Analysis</span>
            </Link>
          </div>

          <div className="nav-section">
            <h3 className="nav-title">Progress</h3>
            <div className="progress-item">
              <span>Current Streak</span>
              <strong>5 days</strong>
            </div>
            <div className="progress-item">
              <span>Puzzles Solved</span>
              <strong>142</strong>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <button className="btn-secondary">Settings</button>
          <button className="btn-secondary">Logout</button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
