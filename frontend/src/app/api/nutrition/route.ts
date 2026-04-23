import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const food = searchParams.get("food");
  const apiKey = process.env.USDA_API_KEY;

  if (!food) return NextResponse.json({ error: "Food query required" }, { status: 400 });
  if (!apiKey) return NextResponse.json({ error: "USDA API Key missing" }, { status: 500 });

  try {
    const res = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${apiKey}&query=${encodeURIComponent(food)}&pageSize=5`);
    const data = await res.json();

    const results = data.foods.map((item: any) => {
      const getNutrient = (name: string) => item.foodNutrients.find((n: any) => n.nutrientName.toLowerCase().includes(name.toLowerCase()))?.value || 0;
      
      return {
        id: item.fdcId,
        name: item.description,
        calories: getNutrient("Energy"),
        protein: getNutrient("Protein"),
        carbs: getNutrient("Carbohydrate"),
        fat: getNutrient("Total lipid"),
        sugar: getNutrient("Sugars"),
        fiber: getNutrient("Fiber"),
        serving: item.servingSize || 100,
        unit: item.servingSizeUnit || "g"
      };
    });

    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json({ error: "Nutrition service unavailable" }, { status: 500 });
  }
}
