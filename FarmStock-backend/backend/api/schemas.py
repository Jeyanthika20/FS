from pydantic import BaseModel, Field, EmailStr
from datetime import datetime
from typing import Optional

# -------- Auth --------

class RegisterSchema(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    role: str = Field(..., description="farmer, buyer, or supplier")

class LoginSchema(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    email: EmailStr
    role: str

class AuthResponse(BaseModel):
    access_token: str
    user: UserOut

class VerifyResponse(BaseModel):
    success: bool
    user: UserOut

# -------- Prediction Input --------

class PredictSchema(BaseModel):
    state: str = Field(min_length=2)
    market: str = Field(min_length=2)
    commodity: str = Field(min_length=2)
    month: int = Field(ge=1, le=12)
    year: int = Field(ge=2000, le=2100)
    quantity: float = Field(gt=0, lt=1_000_000)

# -------- Product Output --------

class ProductOut(BaseModel):
    id: int
    name: str
    quantity: float
    predicted_price: float
    created_at: datetime

    class Config:
        from_attributes = True  # Pydantic v2 compatibility
