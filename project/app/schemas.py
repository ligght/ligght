from pydantic import BaseModel, EmailStr
from typing import List, Optional,Literal

class UserCreate(BaseModel):
    email: str
    password: str
    nickname: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserProfile(BaseModel):
    id: str
    email: EmailStr
    nickname: str
    avatar: Optional[str]
    isAdmin: bool
    status: Literal["open", "blocked", "pending"]
    bio: Optional[str]
    phone: Optional[str]
    location: Optional[str]
    joinDate: Optional[str]


class Car(BaseModel):
    id:str
    brand: str
    model: str
    year: str
    price: int
    power: int
    bodyType: str
    drive: str
    images: List[str]
    description: str
    color: str
    fuelType: str
    transmission: str

class CarOffers(BaseModel):
    id: str
    brand: str
    model: str
    year: int
    price: int
    odometer: int
    power: int
    bodyType: str
    drive: str
    images: List[str]
    ownerId: str
    ownerNickname: str
    ownerAvatar: str
    status: Literal["open", "sold","closed", "pending"]
    createdAt: str
    description: str
    transmission: str
    fuelType: str
    color: str
    location: str

class Review(BaseModel):
    id: str
    fromUserId: str
    fromUserNickname: str
    toUserId: str
    offerId: str
    offerTitle: str
    rating: int
    comment: str
    photos: List[str]
    createdAt: str

class ReviewCreate(BaseModel):
    fromUserId: str
    toUserId: str
    offerId: str
    rating: int
    comment: str

