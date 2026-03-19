# Chess Trainer AI

An advanced, free chess training platform that goes beyond traditional game review by combining engine analysis, personalized training, and AI-driven coaching.

## Features

- **Complete Game Analysis**: Upload PGN files and get deep analysis from Stockfish
- **Personalized Training**: AI-generated exercises based on your weaknesses
- **Recurring Mistake Detection**: Identify patterns in your play
- **Intelligent Feedback**: Natural language insights from AI coaching
- **Progress Tracking**: Monitor your improvement over time

## Architecture

### Backend (Python/FastAPI)
- **Framework**: FastAPI with SQLAlchemy
- **Database**: PostgreSQL
- **Engine Integration**: Stockfish for position analysis
- **AI Layer**: OpenAI GPT for natural language insights

### Frontend (React/TypeScript)
- **Framework**: React with TypeScript
- **Chess Board**: react-chessboard component
- **Styling**: Custom CSS

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL
- Stockfish chess engine
- OpenAI API key (optional, for AI insights)

### Backend Setup

1. **Create virtual environment**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up database**:
   ```bash
   # Create PostgreSQL database
   createdb chess_trainer

   # Run schema
   psql chess_trainer < ../database/schema.sql
   ```

4. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

5. **Run the backend**:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Games
- `POST /games/upload` - Upload PGN file
- `GET /games/` - List user games
- `POST /games/{id}/analyze` - Start game analysis

### Analysis
- `GET /analysis/{game_id}` - Get game analysis
- `GET /analysis/{game_id}/moves/{move_id}` - Get move analysis

### Training
- `POST /training/plans` - Create training plan
- `GET /training/plans` - List training plans
- `GET /training/exercises` - Get available exercises

### AI Coaching
- `POST /coaching/insights/{game_id}` - Generate AI insights
- `GET /coaching/insights` - Get user insights

## Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Database Migrations
```bash
cd backend
alembic revision --autogenerate -m "Migration message"
alembic upgrade head
```

## Deployment

### Docker
```bash
docker-compose up -d
```

### Production
- Set `DEBUG=false` in environment
- Use production WSGI server (gunicorn)
- Set up proper database backups
- Configure SSL certificates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Stockfish chess engine
- OpenAI for AI insights
- React Chessboard library
- FastAPI framework