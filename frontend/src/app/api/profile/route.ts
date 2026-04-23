import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS profiles (
      user_id INTEGER PRIMARY KEY,
      full_name TEXT,
      age INTEGER,
      gender TEXT,
      height NUMERIC,
      weight NUMERIC,
      target_weight NUMERIC,
      goal TEXT,
      activity_level TEXT,
      food_preference TEXT,
      workout_type TEXT,
      language TEXT DEFAULT 'english',
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  // Ensure activity_level and goal columns exist
  await pool.query(`
    DO $$ 
    BEGIN 
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='activity_level') THEN
        ALTER TABLE profiles ADD COLUMN activity_level TEXT;
        ALTER TABLE profiles ADD COLUMN goal TEXT;
      END IF;
    END $$;
  `);
}

export async function GET() {
  try {
    await ensureTable();
    const res = await pool.query("SELECT * FROM profiles WHERE user_id = 1");
    return NextResponse.json(res.rows[0] || {});
  } catch (err: any) {
    console.error("Profile GET Error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    await ensureTable();

    const query = `
      INSERT INTO profiles (user_id, full_name, age, gender, height, weight, target_weight, goal, activity_level, food_preference, workout_type, language)
      VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      ON CONFLICT (user_id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        age = EXCLUDED.age,
        gender = EXCLUDED.gender,
        height = EXCLUDED.height,
        weight = EXCLUDED.weight,
        target_weight = EXCLUDED.target_weight,
        goal = EXCLUDED.goal,
        activity_level = EXCLUDED.activity_level,
        food_preference = EXCLUDED.food_preference,
        workout_type = EXCLUDED.workout_type,
        language = EXCLUDED.language,
        updated_at = CURRENT_TIMESTAMP
    `;

    await pool.query(query, [
      data.full_name, data.age, data.gender, data.height, data.weight, 
      data.target_weight, data.goal, data.activity_level, 
      data.food_preference, data.workout_type, data.language
    ]);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Profile POST Error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
