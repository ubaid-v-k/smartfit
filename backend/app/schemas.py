from pydantic import BaseModel
from typing import Optional, List
from datetime import date, datetime

class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class ProfileBase(BaseModel):
    full_name: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    height: Optional[float] = None
    weight: Optional[float] = None
    target_weight: Optional[float] = None
    goal: Optional[str] = None
    activity_level: Optional[str] = None
    food_preference: Optional[str] = None
    workout_preference: Optional[str] = None
    country: Optional[str] = None
    language: Optional[str] = "English"
    limitations: Optional[str] = None
    sleep_target: Optional[int] = 8
    water_target: Optional[float] = 3.0
    avatar_url: Optional[str] = None

class ProfileCreate(ProfileBase):
    pass

class ProfileResponse(ProfileBase):
    id: int
    user_id: int
    updated_at: datetime
    class Config:
        from_attributes = True

class DailyLogBase(BaseModel):
    weight: Optional[float] = None
    water_intake: Optional[float] = 0.0
    sleep_hours: Optional[float] = 0.0
    mood: Optional[str] = None
    workout_completed: Optional[bool] = False
    steps: Optional[int] = 0
    calories_consumed: Optional[int] = 0

class DailyLogCreate(DailyLogBase):
    date: Optional[date] = None

class DailyLogResponse(DailyLogBase):
    id: int
    user_id: int
    date: date
    class Config:
        from_attributes = True

class MealLogBase(BaseModel):
    meal_type: str
    food_name: str
    calories: int
    protein: float
    carbs: float
    fat: float

class MealLogCreate(MealLogBase):
    date: Optional[date] = None

class MealLogResponse(MealLogBase):
    id: int
    user_id: int
    date: date
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class DashboardData(BaseModel):
    profile: ProfileResponse
    today_log: Optional[DailyLogResponse] = None
    recent_meals: List[MealLogResponse] = []
    streak: int = 0
