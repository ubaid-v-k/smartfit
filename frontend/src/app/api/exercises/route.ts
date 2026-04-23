import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://oss.exercisedb.dev/api/v1/exercises");
    if (!res.ok) throw new Error("Failed to fetch from ExerciseDB");
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("ExerciseDB Error:", error);
    return NextResponse.json({ error: "Workout data unavailable" }, { status: 500 });
  }
}
