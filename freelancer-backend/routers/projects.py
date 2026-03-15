from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import Project, Client
from schemas import ProjectCreate, ProjectUpdate, ProjectOut
from routers.auth import get_current_user

router = APIRouter(prefix="/api/projects", tags=["Projects"])


@router.get("", response_model=List[ProjectOut])
def get_projects(token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    return db.query(Project).filter(Project.owner_id == user.id).all()


@router.post("", response_model=ProjectOut)
def create_project(payload: ProjectCreate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    client = db.query(Client).filter(Client.id == payload.client_id, Client.owner_id == user.id).first()
    if not client: raise HTTPException(404, "Client not found")
    project = Project(**payload.model_dump(), owner_id=user.id)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.put("/{project_id}", response_model=ProjectOut)
def update_project(project_id: int, payload: ProjectUpdate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    project = db.query(Project).filter(Project.id == project_id, Project.owner_id == user.id).first()
    if not project: raise HTTPException(404, "Project not found")
    for field, value in payload.model_dump(exclude_none=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}")
def delete_project(project_id: int, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    project = db.query(Project).filter(Project.id == project_id, Project.owner_id == user.id).first()
    if not project: raise HTTPException(404, "Project not found")
    db.delete(project)
    db.commit()
    return {"message": "Deleted"}