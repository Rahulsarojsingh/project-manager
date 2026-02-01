from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

# Token Schemas
class Token(BaseModel):
    access_token: str
    token_type: str
    user_id: int
    email: str

class TokenData(BaseModel):
    email: Optional[str] = None

# User Schemas
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserOTP(BaseModel):
    email: EmailStr
    otp: str
    password: str

class User(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# File Schemas
class FileBase(BaseModel):
    filename: str
    file_type: str
    size: int

class FileCreate(FileBase):
    project_id: int

class File(FileBase):
    id: int
    project_id: int
    uploaded_at: datetime

    class Config:
        from_attributes = True

# Project Schemas
class ProjectBase(BaseModel):
    name: str
    description: str
    type: str
    client: str
    category: str
    start_date: str

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    user_id: int
    status: str
    created_at: datetime
    files: List[File] = []

    class Config:
        from_attributes = True
