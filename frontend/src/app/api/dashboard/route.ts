import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function ensureBaseTables() {
  // Ensure users table exists
  await pool.query(`CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, email TEXT UNIQUE)`);
  // Seed user 1 if not exists
  await pool.query(`INSERT INTO users (id, email) VALUES (1, 'demo@smartfit.com') ON CONFLICT (id) DO NOTHING`);
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing API Key" }, { status: 500 });

    const profile = await req.json();
    const groq = new Groq({ apiKey });

    await ensureBaseTables();

    // Calculate BMI
    const h = Number(profile.height) || 175;
    const w = Number(profile.weight) || 70;
    const heightM = h / 100;
    const bmi = Number((w / (heightM * heightM)).toFixed(1));
    const status = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
    const maintenance = profile.gender === 'male' ? 2500 : 2000;
    
    // Groq Summary
    const prompt = `You are a fitness expert. User profile: ${profile.age}yo, weight ${w}kg, goal: ${profile.goal}.
    Provide 3 quick fitness tips. Return ONLY a JSON object: {"ai_tips": ["tip1", "tip2", "tip3"]}`;

    let aiTips = ["Stay consistent", "Drink more water", "Keep moving"];
    try {
        const completion = await groq.chat.completions.create({
          messages: [{ role: "system", content: prompt }],
          model: "llama-3.1-8b-instant",
          response_format: { type: "json_object" }
        });
        const aiRes = JSON.parse(completion.choices[0]?.message?.content || '{}');
        if (aiRes.ai_tips) aiTips = aiRes.ai_tips;
    } catch (e: any) {
        console.warn("Groq API Warning:", e.message);
    }

    // Log Progress
    try {
        await pool.query(`CREATE TABLE IF NOT EXISTS progress_logs (id SERIAL PRIMARY KEY, user_id INTEGER, weight NUMERIC, logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
        await pool.query("INSERT INTO progress_logs (user_id, weight) VALUES (1, $1)", [w]);
    } catch (e: any) {
        console.error("Database Logging Error:", e.message);
    }

    return NextResponse.json({
      success: true,
      user: profile.name || "User",
      health_report: { bmi, status, ideal_weight: "Healthy Range", water_intake: "3.2L" },
      calories: { maintenance, fat_loss: maintenance - 500, muscle_gain: maintenance + 300 },
      ai_tips: aiTips
    });
  } catch (err: any) {
    console.error("Dashboard API Final Catch:", err.message);
    return NextResponse.json({ error: "Failed to generate report" }, { status: 500 });
  }
}
