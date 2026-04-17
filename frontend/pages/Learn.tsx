import React, { useState } from 'react';
import './Learn.css';

interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  lessons: number;
  progress: number;
}

const Learn: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const courses: Course[] = [
    {
      id: 1,
      title: 'Opening Principles',
      description: 'Learn the fundamentals of good opening play',
      category: 'openings',
      difficulty: 'beginner',
      lessons: 12,
      progress: 60,
    },
    {
      id: 2,
      title: 'Tactical Patterns',
      description: 'Master common tactical motifs and combinations',
      category: 'tactics',
      difficulty: 'intermediate',
      lessons: 15,
      progress: 40,
    },
    {
      id: 3,
      title: 'Endgame Essentials',
      description: 'Understanding key endgame positions',
      category: 'endgames',
      difficulty: 'beginner',
      lessons: 20,
      progress: 0,
    },
    {
      id: 4,
      title: 'Strategic Concepts',
      description: 'Learn positional understanding and strategy',
      category: 'strategy',
      difficulty: 'intermediate',
      lessons: 18,
      progress: 30,
    },
  ];

  const filteredCourses = selectedCategory === 'all'
    ? courses
    : courses.filter(c => c.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '#10b981';
      case 'intermediate': return '#f59e0b';
      case 'advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="learn">
      <h1>Learn Chess</h1>
      <p className="subtitle">Comprehensive courses to improve your game</p>

      <div className="filters">
        <button
          className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Courses
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'openings' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('openings')}
        >
          Openings
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'tactics' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('tactics')}
        >
          Tactics
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'endgames' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('endgames')}
        >
          Endgames
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'strategy' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('strategy')}
        >
          Strategy
        </button>
      </div>

      <div className="courses-grid">
        {filteredCourses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <h3>{course.title}</h3>
              <span
                className="difficulty-badge"
                style={{ backgroundColor: getDifficultyColor(course.difficulty) }}
              >
                {course.difficulty}
              </span>
            </div>

            <p className="course-description">{course.description}</p>

            <div className="course-stats">
              <span>📖 {course.lessons} lessons</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <p className="progress-text">{course.progress}% complete</p>

            <button className="btn-start">
              {course.progress > 0 ? 'Continue' : 'Start'} Course
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Learn;
