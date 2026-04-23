import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  try {
    const profile = await req.json();
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing API Key" }, { status: 500 });

    const groq = new Groq({ apiKey });
    
    const prompt = `Generate a premium meal plan for a ${profile.age}yo ${profile.gender}, ${profile.weight}kg, goal: ${profile.goal}.
    Preference: ${profile.food_preference}. Include Indian/Kerala options if relevant.
    Return ONLY JSON with structure: {
      "breakfast": {"name": "...", "calories": 0, "protein": 0},
      "lunch": {"name": "...", "calories": 0, "protein": 0},
      "dinner": {"name": "...", "calories": 0, "protein": 0},
      "snacks": {"name": "...", "calories": 0, "protein": 0},
      "total_calories": 0,
      "ai_insight": "..."
    }`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "llama-3.1-8b-instant",
      response_format: { type: "json_object" }
    });

    return NextResponse.json(JSON.parse(completion.choices[0]?.message?.content || "{}"));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
