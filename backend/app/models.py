from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Date, Text, Boolean, JSON
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    profile = relationship("Profile", back_populates="user", uselist=False)
    daily_logs = relationship("DailyLog", back_populates="user")
    meal_logs = relationship("MealLog", back_populates="user")
    workout_logs = relationship("WorkoutLog", back_populates="user")
    chat_history = relationship("ChatHistory", back_populates="user")
    streaks = relationship("Streak", back_populates="user", uselist=False)
    achievements = relationship("Achievement", back_populates="user")

class Profile(Base):
    __tablename__ = "profiles"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    
    full_name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    height = Column(Float)
    weight = Column(Float)
    target_weight = Column(Float)
    goal = Column(String) # Fat Loss, Muscle Gain, Maintain, Athletic
    activity_level = Column(String) # Sedentary, Light, Moderate, Active, Very Active
    food_preference = Column(String) # Veg, Non-Veg, Vegan, Keto, etc.
    workout_preference = Column(String) # Home, Gym
    country = Column(String)
    language = Column(String, default="English")
    limitations = Column(Text) # Injuries or limitations
    sleep_target = Column(Integer, default=8)
    water_target = Column(Float, default=3.0)
    avatar_url = Column(String)
    
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="profile")

class DailyLog(Base):
    __tablename__ = "daily_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    date = Column(Date, default=datetime.utcnow().date())
    
    weight = Column(Float)
    water_intake = Column(Float, default=0.0)
    sleep_hours = Column(Float, default=0.0)
    mood = Column(String)
    workout_completed = Column(Boolean, default=False)
    steps = Column(Integer, default=0)
    calories_consumed = Column(Integer, default=0)
    
    user = relationship("User", back_populates="daily_logs")

class MealLog(Base):
    __tablename__ = "meal_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    date = Column(Date, default=datetime.utcnow().date())
    
    meal_type = Column(String) # Breakfast, Lunch, Dinner, Snack
    food_name = Column(String)
    calories = Column(Integer)
    protein = Column(Float)
    carbs = Column(Float)
    fat = Column(Float)
    
    user = relationship("User", back_populates="meal_logs")

class WorkoutLog(Base):
    __tablename__ = "workout_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    date = Column(Date, default=datetime.utcnow().date())
    
    exercise_name = Column(String)
    sets = Column(Integer)
    reps = Column(Integer)
    weight_lifted = Column(Float)
    duration_mins = Column(Integer)
    
    user = relationship("User", back_populates="workout_logs")

class ChatHistory(Base):
    __tablename__ = "chat_history"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    timestamp = Column(DateTime, default=datetime.utcnow)
    role = Column(String) # user, assistant
    content = Column(Text)
    
    user = relationship("User", back_populates="chat_history")

class Streak(Base):
    __tablename__ = "streaks"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    current_streak = Column(Integer, default=0)
    highest_streak = Column(Integer, default=0)
    last_activity_date = Column(Date)
    
    user = relationship("User", back_populates="streaks")

class Achievement(Base):
    __tablename__ = "achievements"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    description = Column(String)
    icon = Column(String)
    unlocked_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="achievements")

class OTP(Base):
    __tablename__ = "otps"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, index=True)
    code = Column(String)
    expires_at = Column(DateTime)
