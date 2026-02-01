from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.security import verify_password, get_password_hash, create_access_token
from ..models import models
from ..schemas import schemas
from typing import Any

router = APIRouter()

@router.post("/login", response_model=schemas.Token)
def login(user_credentials: schemas.UserCreate, db: Session = Depends(get_db)) -> Any:
    user = db.query(models.User).filter(models.User.email == user_credentials.email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )
    if not verify_password(user_credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )
    
    access_token = create_access_token(data={"sub": user.email})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": user.id,
        "email": user.email
    }

@router.post("/verify-email")
def verify_email(email_data: schemas.UserBase):
    # Mocking email verification/OTP sending
    return {"message": "OTP sent to email (Mocked)"}

@router.post("/verify-otp", response_model=schemas.Token)
def verify_otp(otp_data: schemas.UserOTP, db: Session = Depends(get_db)):
    # Mocking OTP verification, directly creates user for now
    user = db.query(models.User).filter(models.User.email == otp_data.email).first()
    if user:
        raise HTTPException(status_code=400, detail="User already registered")
    
    new_user = models.User(
        email=otp_data.email,
        hashed_password=get_password_hash(otp_data.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    access_token = create_access_token(data={"sub": new_user.email})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": new_user.id,
        "email": new_user.email
    }
