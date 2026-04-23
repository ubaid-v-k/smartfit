import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function syncSchema() {
  try {
    // 1. Progress Logs
    await pool.query(`CREATE TABLE IF NOT EXISTS progress_logs (id SERIAL PRIMARY KEY, user_id INTEGER, weight NUMERIC, logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
    
    // Check for logged_at
    const checkLoggedAt = await pool.query(`SELECT column_name FROM information_schema.columns WHERE table_name='progress_logs' AND column_name='logged_at'`);
    if (checkLoggedAt.rowCount === 0) {
      console.log("Migrating progress_logs: Adding logged_at");
      await pool.query(`ALTER TABLE progress_logs ADD COLUMN logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`);
    }

    // 2. Chat History
    await pool.query(`CREATE TABLE IF NOT EXISTS chat_history (id SERIAL PRIMARY KEY, user_id INTEGER, message TEXT, reply TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
    
    // Check for message
    const checkMessage = await pool.query(`SELECT column_name FROM information_schema.columns WHERE table_name='chat_history' AND column_name='message'`);
    if (checkMessage.rowCount === 0) {
       console.log("Migrating chat_history: Adding message/reply");
       await pool.query(`ALTER TABLE chat_history ADD COLUMN message TEXT`);
       await pool.query(`ALTER TABLE chat_history ADD COLUMN reply TEXT`);
       await pool.query(`ALTER TABLE chat_history ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`);
    }
  } catch (e: any) {
    console.error("Schema Sync Error:", e.message);
  }
}

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "API Key Missing" }, { status: 500 });

    const userId = 1;
    await syncSchema();

    // Fetch context
    const profileRes = await pool.query("SELECT * FROM profiles WHERE user_id = $1", [userId]);
    const profile = profileRes.rows[0] || {};
    
    // Safety query
    const progressRes = await pool.query("SELECT weight FROM progress_logs WHERE user_id = $1 ORDER BY id DESC LIMIT 3", [userId]);
    const historyRes = await pool.query("SELECT message, reply FROM chat_history WHERE user_id = $1 ORDER BY id DESC LIMIT 3", [userId]);

    const groq = new Groq({ apiKey });
    const systemPrompt = `You are SmartFit AI Coach. User: ${profile.full_name || 'Member'}, Goal: ${profile.goal || 'Fitness'}. Be concise and motivating.`;

    console.log("Sending request to Groq with prompt:", systemPrompt);

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...historyRes.rows.reverse().map(h => ([
          { role: "user", content: h.message || "" },
          { role: "assistant", content: h.reply || "" }
        ])).flat(),
        { role: "user", content: message }
      ],
      model: "llama-3.1-8b-instant",
    });

    const reply = completion.choices[0]?.message?.content || "I'm here to help!";
    await pool.query("INSERT INTO chat_history (user_id, message, reply) VALUES ($1, $2, $3)", [userId, message, reply]);

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("Chat API Critical Failure:", error);
    return NextResponse.json({ error: error.message || "Failed to get response from AI" }, { status: 500 });
  }
}
