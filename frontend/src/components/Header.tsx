import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAuthToken } from '../services/api';

const Header: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('chess_trainer_token');
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    setAuthToken(null);
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <header className="header">
      <nav>
        <h1>Chess Trainer AI</h1>
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/analysis">Game Analysis</Link>
          <Link to="/training">Training</Link>
          {!isAuthenticated ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <button className="btn btn-link" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;