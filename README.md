# SmartFit AI - Health & Fitness Companion

SmartFit AI is a comprehensive health and fitness application that uses AI to provide personalized diet plans, workout routines, and fitness coaching.

## Project Structure

- **frontend/**: Next.js application (React, Tailwind CSS, Lucide Icons)
- **backend/**: FastAPI application (Python, SQLAlchemy, PostgreSQL)

## Prerequisites

- Node.js (v18+)
- Python (v3.9+)
- PostgreSQL
- Groq API Key (for AI features)

## Getting Started

### 1. Database Setup

1. Create a PostgreSQL database named `smartfit_db`.
2. The schema will be automatically created by the backend and frontend on first run.

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```
3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Set environment variables (Optional, defaults are provided in `backend/app/database.py`):
   - `DATABASE_URL=postgresql://postgres:password@localhost:5432/smartfit_db`
   - `GROQ_API_KEY=your_groq_api_key_here`
6. Run the backend server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend will be available at `http://127.0.0.1:8000`.

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the `frontend/` directory (refer to `.env.example` if available):
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   DATABASE_URL=postgresql://postgres:password@localhost:5432/smartfit_db
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`.

## Features

- **AI Health Analysis**: Get personalized BMI and calorie recommendations.
- **AI Coach**: Chat with an AI trainer powered by Groq (Llama 3).
- **Diet & Workout Plans**: Generated based on user profile and goals.
- **Progress Tracking**: Log your weight and track your fitness journey.

## Troubleshooting

- **Groq Not Working**: Ensure your API key is correct in `frontend/.env.local` and that you have internet access.
- **Database Connection**: Check if PostgreSQL is running and the credentials in `DATABASE_URL` are correct.
