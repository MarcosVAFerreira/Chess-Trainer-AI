import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="header">
      <nav>
        <h1>Chess Trainer AI</h1>
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/analysis">Game Analysis</Link>
          <Link to="/training">Training</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;