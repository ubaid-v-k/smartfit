import { NextResponse } from "next/server";
import { Pool } from "pg";
import { cookies } from "next/headers";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json();

    // Verify OTP
    const res = await pool.query(
      "SELECT * FROM otps WHERE email = $1 AND code = $2 AND expires_at > NOW() ORDER BY id DESC LIMIT 1",
      [email, code]
    );

    if (res.rows.length === 0) {
      return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 400 });
    }

    // Ensure User Exists
    await pool.query("CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL)");
    
    let userRes = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (userRes.rows.length === 0) {
      userRes = await pool.query("INSERT INTO users (email) VALUES ($1) RETURNING *", [email]);
      // Create initial profile
      await pool.query("INSERT INTO profiles (user_id, full_name) VALUES ($1, $2) ON CONFLICT DO NOTHING", [userRes.rows[0].id, email.split('@')[0]]);
    }

    const user = userRes.rows[0];

    // Create Session (simplified)
    const token = Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2);
    
    // Set cookie
    cookies().set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });

    return NextResponse.json({ success: true, user });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
