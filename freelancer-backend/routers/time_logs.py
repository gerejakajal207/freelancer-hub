from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import TimeLog, Project
from schemas import TimeLogCreate, TimeLogUpdate, TimeLogOut
from routers.auth import get_current_user

router = APIRouter(prefix="/api/time-logs", tags=["Time Logs"])


@router.get("", response_model=List[TimeLogOut])
def get_logs(token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    return db.query(TimeLog).filter(TimeLog.owner_id == user.id).order_by(TimeLog.created_at.desc()).all()


@router.post("", response_model=TimeLogOut)
def create_log(payload: TimeLogCreate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    project = db.query(Project).filter(Project.id == payload.project_id, Project.owner_id == user.id).first()
    if not project: raise HTTPException(404, "Project not found")
    log = TimeLog(**payload.model_dump(), owner_id=user.id)
    db.add(log)
    if payload.billable and user.hourly_rate:
        project.spent = (project.spent or 0) + (payload.hours * user.hourly_rate)
    db.commit()
    db.refresh(log)
    return log


@router.delete("/{log_id}")
def delete_log(log_id: int, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    log = db.query(TimeLog).filter(TimeLog.id == log_id, TimeLog.owner_id == user.id).first()
    if not log: raise HTTPException(404, "Log not found")
    db.delete(log)
    db.commit()
    return {"message": "Deleted"}