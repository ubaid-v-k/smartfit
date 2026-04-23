import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS meal_logs (
      id SERIAL PRIMARY KEY,
      user_id INTEGER,
      food_name TEXT,
      calories NUMERIC,
      protein NUMERIC,
      carbs NUMERIC,
      fat NUMERIC,
      meal_type TEXT,
      logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function POST(req: Request) {
  try {
    const meal = await req.json();
    const userId = 1;

    await ensureTable();

    await pool.query(`
      INSERT INTO meal_logs (user_id, food_name, calories, protein, carbs, fat, meal_type)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `, [userId, meal.name, meal.calories, meal.protein, meal.carbs, meal.fat, meal.type || "Snack"]);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Meal Log POST Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const userId = 1;
    await ensureTable();
    
    const res = await pool.query(`
      SELECT * FROM meal_logs 
      WHERE user_id = $1 AND logged_at >= CURRENT_DATE 
      ORDER BY logged_at DESC
    `, [userId]);
    return NextResponse.json(res.rows);
  } catch (error: any) {
    console.error("Meal Log GET Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
