import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing API Key" }, { status: 500 });

    const profile = await req.json();
    const groq = new Groq({ apiKey });

    const prompt = `Create a 7-day fitness workout plan for a ${profile.age}yo ${profile.gender}, goal: ${profile.goal}.
    Return ONLY a JSON object where keys are "Monday" through "Sunday" and values are the workout routine.`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "llama-3.1-8b-instant",
      response_format: { type: "json_object" }
    });

    const workout = JSON.parse(completion.choices[0]?.message?.content || '{}');
    return NextResponse.json(workout);
  } catch (err: any) {
    console.error("Workout Generator Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
