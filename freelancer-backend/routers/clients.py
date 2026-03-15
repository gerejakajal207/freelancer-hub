from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import Client
from schemas import ClientCreate, ClientUpdate, ClientOut
from routers.auth import get_current_user

router = APIRouter(prefix="/api/clients", tags=["Clients"])


@router.get("", response_model=List[ClientOut])
def get_clients(token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    return db.query(Client).filter(Client.owner_id == user.id).all()


@router.post("", response_model=ClientOut)
def create_client(payload: ClientCreate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    client = Client(**payload.model_dump(), owner_id=user.id)
    db.add(client)
    db.commit()
    db.refresh(client)
    return client


@router.put("/{client_id}", response_model=ClientOut)
def update_client(client_id: int, payload: ClientUpdate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    client = db.query(Client).filter(Client.id == client_id, Client.owner_id == user.id).first()
    if not client: raise HTTPException(404, "Client not found")
    for field, value in payload.model_dump(exclude_none=True).items():
        setattr(client, field, value)
    db.commit()
    db.refresh(client)
    return client


@router.delete("/{client_id}")
def delete_client(client_id: int, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    client = db.query(Client).filter(Client.id == client_id, Client.owner_id == user.id).first()
    if not client: raise HTTPException(404, "Client not found")
    db.delete(client)
    db.commit()
    return {"message": "Deleted"}