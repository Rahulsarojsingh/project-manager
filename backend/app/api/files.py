from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..core.security import get_current_user
from ..models import models
from ..schemas import schemas

router = APIRouter()

@router.get("/{project_id}/diagrams", response_model=List[schemas.File])
def get_diagrams(project_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.File).filter(models.File.project_id == project_id, models.File.file_type == "diagram").all()

@router.get("/{project_id}/documents", response_model=List[schemas.File])
def get_documents(project_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.File).filter(models.File.project_id == project_id, models.File.file_type == "document").all()
