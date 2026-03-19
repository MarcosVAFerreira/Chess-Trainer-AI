from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from .config import settings
from .database import engine, Base
from .routers import auth, games, analysis, training, coaching

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Chess Trainer AI",
    description="Advanced chess training platform with AI-driven coaching",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(games.router, prefix="/games", tags=["Games"])
app.include_router(analysis.router, prefix="/analysis", tags=["Analysis"])
app.include_router(training.router, prefix="/training", tags=["Training"])
app.include_router(coaching.router, prefix="/coaching", tags=["AI Coaching"])

@app.get("/")
async def root():
    return {"message": "Chess Trainer AI API", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)