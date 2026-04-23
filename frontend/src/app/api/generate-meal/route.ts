import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing API Key" }, { status: 500 });

    const profile = await req.json();
    const groq = new Groq({ apiKey });

    const prompt = `Create a healthy daily meal plan. Goal: ${profile.goal}. Preference: ${profile.food_preference}.
    Return ONLY a JSON object with keys: "Breakfast", "Lunch", "Dinner", "Snacks" and values as meal description with estimated calories.`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "llama-3.1-8b-instant",
      response_format: { type: "json_object" }
    });

    const meal = JSON.parse(completion.choices[0]?.message?.content || '{}');
    return NextResponse.json(meal);
  } catch (err: any) {
    console.error("Meal Generator Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
