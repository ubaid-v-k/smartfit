import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    // Save OTP to DB
    await pool.query(`
      CREATE TABLE IF NOT EXISTS otps (
        id SERIAL PRIMARY KEY,
        email TEXT NOT NULL,
        code TEXT NOT NULL,
        expires_at TIMESTAMP NOT NULL
      )
    `);

    await pool.query("INSERT INTO otps (email, code, expires_at) VALUES ($1, $2, $3)", [email, otp, expiresAt]);

    // In a real production app, we would send this via Resend/Nodemailer
    console.log(`[AUTH] OTP for ${email}: ${otp}`);

    return NextResponse.json({ success: true, message: "OTP sent successfully" });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
