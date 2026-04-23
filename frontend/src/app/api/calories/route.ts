import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { age, weight, height, gender, activity } = await req.json();
    
    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const activityMultipliers: any = {
      low: 1.2,
      medium: 1.55,
      high: 1.9
    };

    const tdee = Math.round(bmr * (activityMultipliers[activity] || 1.2));

    return NextResponse.json({
      maintenance: tdee,
      fat_loss: tdee - 500,
      muscle_gain: tdee + 300
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
