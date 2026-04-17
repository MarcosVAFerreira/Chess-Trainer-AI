import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Layout
import Header from './components/Header';
import Sidebar from './components/Sidebar';

// Pages
import Home from './pages/Home';
import Learn from './pages/Learn';
import PlayGame from './pages/PlayGame';
import Analysis from './pages/Analysis';
import Puzzles from './pages/Puzzles';

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <Router>
      <div className="app-container">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="app-content">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/play" element={<PlayGame />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/puzzles" element={<Puzzles />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
