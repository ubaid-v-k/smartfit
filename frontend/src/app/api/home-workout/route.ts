import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://oss.exercisedb.dev/api/v1/exercises/equipment/body%20weight");
    if (!res.ok) throw new Error("Failed to fetch home workouts");
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("ExerciseDB Error:", error);
    return NextResponse.json({ error: "Home workout data unavailable" }, { status: 500 });
  }
}
