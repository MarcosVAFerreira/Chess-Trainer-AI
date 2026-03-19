from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User, TrainingPlan, Exercise
from ..schemas import TrainingPlanCreate, TrainingPlanResponse, ExerciseResponse
from ..routers.auth import get_current_user

router = APIRouter()

@router.post("/plans", response_model=TrainingPlanResponse)
async def create_training_plan(
    plan: TrainingPlanCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_plan = TrainingPlan(
        user_id=current_user.id,
        name=plan.name,
        description=plan.description,
        difficulty_level=plan.difficulty_level,
        focus_areas=plan.focus_areas
    )

    db.add(db_plan)
    db.commit()
    db.refresh(db_plan)
    return db_plan

@router.get("/plans", response_model=List[TrainingPlanResponse])
async def get_user_training_plans(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    plans = db.query(TrainingPlan).filter(
        TrainingPlan.user_id == current_user.id,
        TrainingPlan.is_active == True
    ).all()
    return plans

@router.get("/plans/{plan_id}", response_model=TrainingPlanResponse)
async def get_training_plan(
    plan_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    plan = db.query(TrainingPlan).filter(
        TrainingPlan.id == plan_id,
        TrainingPlan.user_id == current_user.id
    ).first()

    if not plan:
        raise HTTPException(status_code=404, detail="Training plan not found")

    return plan

@router.get("/plans/{plan_id}/exercises", response_model=List[ExerciseResponse])
async def get_plan_exercises(
    plan_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify plan ownership
    plan = db.query(TrainingPlan).filter(
        TrainingPlan.id == plan_id,
        TrainingPlan.user_id == current_user.id
    ).first()

    if not plan:
        raise HTTPException(status_code=404, detail="Training plan not found")

    exercises = db.query(Exercise).filter(Exercise.training_plan_id == plan_id).all()
    return exercises

@router.get("/exercises", response_model=List[ExerciseResponse])
async def get_available_exercises(
    difficulty: str = None,
    exercise_type: str = None,
    limit: int = 10,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Exercise).join(TrainingPlan).filter(
        TrainingPlan.user_id == current_user.id,
        TrainingPlan.is_active == True
    )

    if difficulty:
        query = query.filter(Exercise.difficulty == difficulty)

    if exercise_type:
        query = query.filter(Exercise.exercise_type == exercise_type)

    exercises = query.limit(limit).all()
    return exercises

@router.get("/exercises/{exercise_id}", response_model=ExerciseResponse)
async def get_exercise(
    exercise_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    exercise = db.query(Exercise).join(TrainingPlan).filter(
        Exercise.id == exercise_id,
        TrainingPlan.user_id == current_user.id
    ).first()

    if not exercise:
        raise HTTPException(status_code=404, detail="Exercise not found")

    return exercise