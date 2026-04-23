import { NextResponse } from "next/server";

/**
 * ExerciseDB Body Part Mapping & Normalization
 * Standard ExerciseDB parts: back, cardio, chest, lower arms, lower legs, neck, shoulders, upper arms, upper legs, waist
 */
const BODY_PART_MAP: Record<string, string> = {
  "chest": "chest",
  "back": "back",
  "cardio": "cardio",
  "shoulders": "shoulders",
  "neck": "neck",
  "waist": "waist",
  "lower legs": "lower legs",
  "upper legs": "upper legs",
  "lower arms": "lower arms",
  "upper arms": "upper arms",
  "legs": "upper legs", // Fallback
  "arms": "upper arms", // Fallback
};

export async function GET(req: Request, { params }: { params: { bodypart: string } }) {
  try {
    const rawBodyPart = params.bodypart;
    
    // 1. Decode and Normalize
    let bodyPart = decodeURIComponent(rawBodyPart).toLowerCase().trim();
    
    console.log(`[ExerciseDB Proxy] Request for: "${bodyPart}"`);

    // 2. Handle special cases (e.g. Home Workout)
    if (bodyPart.includes("home") || bodyPart.includes("bodyweight")) {
      // Fetch bodyweight exercises instead of bodypart
      const res = await fetch("https://oss.exercisedb.dev/api/v1/exercises/equipment/body%20weight");
      if (!res.ok) throw new Error("Failed to fetch bodyweight exercises");
      const data = await res.json();
      return NextResponse.json(data);
    }

    // 3. Resolve from Map or use raw if not found
    const targetPart = BODY_PART_MAP[bodyPart] || bodyPart;
    
    const targetUrl = `https://oss.exercisedb.dev/api/v1/exercises/bodypart/${encodeURIComponent(targetPart)}`;
    
    console.log(`[ExerciseDB Proxy] Fetching from upstream: ${targetUrl}`);
    
    const res = await fetch(targetUrl, {
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
      console.error(`[ExerciseDB Proxy] Upstream Error: ${res.status} ${res.statusText}`);
      // Return empty array instead of 500 to keep frontend alive
      return NextResponse.json([], { status: 200 });
    }

    const data = await res.json();
    
    // Safety check for array
    if (!Array.isArray(data)) {
      return NextResponse.json([]);
    }

    return NextResponse.json(data);

  } catch (error: any) {
    console.error("[ExerciseDB Proxy] Fatal Error:", error.message);
    // Always return an array to prevent .filter() crashes on frontend
    return NextResponse.json([], { status: 200 });
  }
}
