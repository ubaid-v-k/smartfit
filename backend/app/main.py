from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from datetime import datetime, date, timedelta
from typing import List
import os
from dotenv import load_dotenv

load_dotenv()

import httpx
from . import models, schemas, crud, auth, database
from groq import Groq

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="SmartFit Premium AI API")


@app.on_event("startup")
def startup_event():
    db = database.SessionLocal()
    from sqlalchemy import text
    columns = [
        ("full_name", "TEXT"),
        ("age", "INTEGER"),
        ("gender", "TEXT"),
        ("height", "FLOAT"),
        ("weight", "FLOAT"),
        ("target_weight", "FLOAT"),
        ("goal", "TEXT"),
        ("activity_level", "TEXT"),
        ("food_preference", "TEXT"),
        ("workout_preference", "TEXT"),
        ("country", "TEXT"),
        ("language", "TEXT"),
        ("limitations", "TEXT"),
        ("sleep_target", "INTEGER"),
        ("water_target", "FLOAT"),
        ("avatar_url", "TEXT"),
        ("updated_at", "TIMESTAMP")
    ]
    for col_name, col_type in columns:
        try:
            db.execute(text(f"ALTER TABLE profiles ADD COLUMN {col_name} {col_type}"))
            db.commit()
            print(f"Migration: Added {col_name} to profiles table")
        except Exception as e:
            db.rollback()
    db.close()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Helper for OTP
def generate_otp():
    import random
    return str(random.randint(100000, 999999))

@app.get("/")
def read_root():
    return {"message": "Welcome to SmartFit AI API!"}

@app.post("/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    new_user = crud.create_user(db=db, user=user)
    # Initialize empty profile
    db_profile = models.Profile(user_id=new_user.id, full_name="New Member")
    db.add(db_profile)
    db.commit()
    return new_user

@app.post("/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = crud.get_user_by_email(db, email=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/api/auth/send-otp")
def send_otp(req: dict, db: Session = Depends(database.get_db)):
    email = req.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Email required")
    
    otp_code = generate_otp()
    print(f"DEBUG: OTP for {email} is {otp_code}")
    
    # Store OTP using model
    db_otp = models.OTP(
        email=email, 
        code=otp_code, 
        expires_at=datetime.utcnow() + timedelta(minutes=10)
    )
    db.add(db_otp)
    db.commit()
    return {"success": True}

@app.post("/api/auth/verify-otp")
def verify_otp(req: dict, db: Session = Depends(database.get_db)):
    email = req.get("email")
    code = req.get("code")
    
    # Check OTP using model
    db_otp = db.query(models.OTP).filter(
        models.OTP.email == email, 
        models.OTP.code == code, 
        models.OTP.expires_at > datetime.utcnow()
    ).order_by(models.OTP.id.desc()).first()
    
    if not db_otp:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
    # Get or Create User
    user = db.query(models.User).filter(models.User.email == email).first()
    is_new = False
    if not user:
        is_new = True
        user = models.User(email=email)
        db.add(user)
        db.commit()
        db.refresh(user)
        # Create profile with defaults
        profile = models.Profile(user_id=user.id, full_name=email.split('@')[0])
        db.add(profile)
        db.commit()
    else:
        # Check if profile is incomplete (optional logic)
        profile = db.query(models.Profile).filter(models.Profile.user_id == user.id).first()
        if not profile or not profile.full_name or profile.full_name == email.split('@')[0]:
            is_new = True
    
    # Generate Token
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {
        "access_token": access_token, 
        "token_type": "bearer", 
        "user_email": user.email,
        "is_new_user": is_new
    }


@app.post("/api/auth/simple-login")
def simple_login(req: dict, db: Session = Depends(database.get_db)):
    try:
        email = req.get("email")
        if not email:
            raise HTTPException(status_code=400, detail="Email required")
        
        print(f"DEBUG: Attempting simple login for {email}")
        
        # Get or Create User
        user = db.query(models.User).filter(models.User.email == email).first()
        is_new = False
        if not user:
            print("DEBUG: Creating new user")
            is_new = True
            user = models.User(email=email)
            db.add(user)
            db.commit()
            db.refresh(user)
            # Create profile with defaults
            profile = models.Profile(user_id=user.id, full_name=email.split('@')[0])
            db.add(profile)
            db.commit()
        else:
            print("DEBUG: User exists, checking profile")
            profile = db.query(models.Profile).filter(models.Profile.user_id == user.id).first()
            if not profile or not profile.full_name or profile.full_name == email.split('@')[0]:
                is_new = True
        
        # Generate Token
        access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = auth.create_access_token(
            data={"sub": user.email}, expires_delta=access_token_expires
        )
        
        print("DEBUG: Login successful")
        return {
            "access_token": access_token, 
            "token_type": "bearer", 
            "user_email": user.email,
            "is_new_user": is_new
        }
    except Exception as e:
        print(f"CRITICAL LOGIN ERROR: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/profile", response_model=schemas.ProfileResponse)
def update_profile(profile_data: schemas.ProfileCreate, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    db_profile = db.query(models.Profile).filter(models.Profile.user_id == current_user.id).first()
    if not db_profile:
        db_profile = models.Profile(user_id=current_user.id, full_name="User")
        db.add(db_profile)
        db.commit()
        db.refresh(db_profile)
        
    for key, value in profile_data.model_dump(exclude_unset=True).items() if hasattr(profile_data, 'model_dump') else profile_data.dict(exclude_unset=True).items():
        setattr(db_profile, key, value)
    db.commit()
    db.refresh(db_profile)
    return db_profile

@app.get("/dashboard", response_model=schemas.DashboardData)
def get_dashboard(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    profile = db.query(models.Profile).filter(models.Profile.user_id == current_user.id).first()
    if not profile:
        profile = models.Profile(user_id=current_user.id, full_name="User")
        db.add(profile)
        db.commit()
        db.refresh(profile)
        
    today = date.today()
    today_log = db.query(models.DailyLog).filter(models.DailyLog.user_id == current_user.id, models.DailyLog.date == today).first()
    recent_meals = db.query(models.MealLog).filter(models.MealLog.user_id == current_user.id, models.MealLog.date == today).all()
    streak_record = db.query(models.Streak).filter(models.Streak.user_id == current_user.id).first()
    
    return {
        "profile": profile,
        "today_log": today_log,
        "recent_meals": recent_meals,
        "streak": streak_record.current_streak if streak_record else 0
    }

@app.post("/daily-log", response_model=schemas.DailyLogResponse)
def update_daily_log(log_data: schemas.DailyLogCreate, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    today = date.today()
    db_log = db.query(models.DailyLog).filter(models.DailyLog.user_id == current_user.id, models.DailyLog.date == today).first()
    
    if not db_log:
        db_log = models.DailyLog(user_id=current_user.id, date=today)
        db.add(db_log)
    
    for key, value in log_data.dict(exclude_unset=True).items():
        setattr(db_log, key, value)
    
    db.commit()
    db.refresh(db_log)
    return db_log

@app.post("/chat-ai")
def chat_ai(req: dict, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return {"reply": "Groq API key missing"}
    
    profile = db.query(models.Profile).filter(models.Profile.user_id == current_user.id).first()
    if not profile:
        profile = models.Profile(user_id=current_user.id, full_name="User")
        db.add(profile)
        db.commit()
        db.refresh(profile)
        
    today_log = db.query(models.DailyLog).filter(models.DailyLog.user_id == current_user.id, models.DailyLog.date == date.today()).first()
    
    context = f"User: {profile.full_name}, Age: {profile.age}, Weight: {profile.weight}kg, Goal: {profile.goal}."
    if today_log:
        context += f" Today's water: {today_log.water_intake}L, Sleep: {today_log.sleep_hours}h, Workout: {'Done' if today_log.workout_completed else 'Not yet'}."

    try:
        client = Groq(api_key=api_key)
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": f"You are SmartFit AI Coach. Be concise, motivating and personalized. Context: {context}"},
                {"role": "user", "content": req.get("message", "")}
            ],
        )
        reply = completion.choices[0].message.content
        return {"reply": reply}
    except Exception as e:
        print(f"GROQ ERROR: {str(e)}")
        return {"reply": f"AI Error: {str(e)}"}

@app.get("/api/food-search")
async def food_search(q: str):
    api_key = os.getenv("USDA_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="USDA API key missing")
    
    async with httpx.AsyncClient() as client:
        url = f"https://api.nal.usda.gov/fdc/v1/foods/search?query={q}&pageSize=5&api_key={api_key}"
        res = await client.get(url)
        if res.status_code != 200:
            return {"results": []}
        
        data = res.json()
        results = []
        for food in data.get("foods", []):
            results.append({
                "name": food.get("description"),
                "macros": f"{food.get('foodNutrients', [{}])[0].get('value', 0)} kcal • {food.get('foodNutrients', [{},{},{}])[2].get('value', 0)}g protein"
            })
        return {"results": results}
