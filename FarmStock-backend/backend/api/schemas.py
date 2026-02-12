# from pydantic import BaseModel, EmailStr
# from datetime import datetime
# from typing import Optional


# class RegisterSchema(BaseModel):
#     email: EmailStr
#     password: str
#     role: str = "farmer"
#     name: Optional[str] = None
#     phone: Optional[str] = None
#     address: Optional[str] = None


# class PredictSchema(BaseModel):
#     state: str
#     market: str
#     commodity: str
#     month: int
#     year: int
#     quantity: float


# class ProductCreate(BaseModel):
#     name: str
#     category: str
#     price: float
#     stock: float
#     unit: str = "kg"
#     description: Optional[str] = None
#     image_url: Optional[str] = None


# class ProductOut(BaseModel):
#     id: int
#     name: str
#     category: Optional[str] = None
#     price: Optional[float] = None
#     stock: Optional[float] = None
#     unit: Optional[str] = None
#     description: Optional[str] = None
#     image_url: Optional[str] = None
#     quantity: float
#     predicted_price: float
#     farmer_id: int
#     created_at: datetime

#     class Config:
#         from_attributes = True


# class ProductFull(ProductOut):
#     farmer: "UserOut"

#     class Config:
#         from_attributes = True


# class UserOut(BaseModel):
#     id: int
#     email: str
#     role: str
#     name: Optional[str] = None
#     phone: Optional[str] = None
#     address: Optional[str] = None
   

#     class Config:
#         from_attributes = True


# class UserUpdateSchema(BaseModel):
#     name: Optional[str] = None
#     phone: Optional[str] = None
#     address: Optional[str] = None
#     bio: Optional[str] = None
#     location: Optional[str] = None


# class OrderOut(BaseModel):
#     id: int
#     product_id: int
#     buyer_id: int
#     quantity: float
#     total_price: float
#     status: str
#     created_at: datetime

#     class Config:
#         from_attributes = True


# class NotificationOut(BaseModel):
#     id: int
#     user_id: int
#     title: str
#     message: str
#     type: str
#     read: bool
#     link: Optional[str] = None
#     created_at: datetime

#     class Config:
#         from_attributes = True


# class NotificationCreate(BaseModel):
#     user_id: int
#     title: str
#     message: str
#     type: str
#     link: Optional[str] = None

# ------------------NEW----------------------

from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional


class RegisterSchema(BaseModel):
    email: EmailStr
    password: str
    role: str = "farmer"
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None


class PredictSchema(BaseModel):
    state: str
    market: str
    commodity: str
    month: int
    year: int
    quantity: float


class ProductCreate(BaseModel):
    name: str
    category: str
    price: float
    stock: float
    unit: str = "kg"
    description: Optional[str] = None
    image_url: Optional[str] = None


class ProductOut(BaseModel):
    id: int
    name: str
    category: Optional[str] = None
    price: Optional[float] = None
    stock: Optional[float] = None
    unit: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    quantity: float
    predicted_price: float
    farmer_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class ProductFull(ProductOut):
    farmer: "UserOut"

    class Config:
        from_attributes = True


class UserOut(BaseModel):
    id: int
    email: str
    role: str
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    location: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class UserUpdateSchema(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None


class OrderOut(BaseModel):
    id: int
    product_id: int
    buyer_id: int
    quantity: float
    total_price: float
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class NotificationOut(BaseModel):
    id: int
    user_id: int
    title: str
    message: str
    type: str
    read: bool
    link: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class NotificationCreate(BaseModel):
    user_id: int
    title: str
    message: str
    type: str
    link: Optional[str] = None

