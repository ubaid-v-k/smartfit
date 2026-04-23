import os
from sqlalchemy import create_all, text
from app.database import engine, SessionLocal
from dotenv import load_dotenv

load_dotenv()

def migrate():
    print("Starting migration...")
    with engine.connect() as conn:
        # Add columns to profiles table if they don't exist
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
            ("avatar_url", "TEXT")
        ]
        
        for col_name, col_type in columns:
            try:
                conn.execute(text(f"ALTER TABLE profiles ADD COLUMN {col_name} {col_type}"))
                conn.commit()
                print(f"Added column: {col_name}")
            except Exception as e:
                print(f"Column {col_name} might already exist or error: {e}")
                
    print("Migration complete!")

if __name__ == "__main__":
    migrate()
