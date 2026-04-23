"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Diet() {
  const [dietPlan, setDietPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Calling local Next.js API with a default profile
    axios.post("/api/generate-meal", {
      goal: "lose_weight",
      food_preference: "non-veg",
      age: 25
    })
      .then(res => {
        setDietPlan(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <DashboardLayout><div className="flex items-center justify-center h-full">Loading...</div></DashboardLayout>;
  return (
    <DashboardLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Your Diet Plan</h1>
          <p className="text-gray-500 text-sm">2100 kcal / day</p>
        </div>
        <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&h=100&fit=crop&q=80" alt="Food" className="h-16 rounded-xl object-cover shadow-sm" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-8 space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[1, 2, 3, 4, 5, 6, 7].map(d => (
              <button key={d} className={`px-6 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${d === 1 ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20' : 'bg-white border border-gray-200 text-slate-600 hover:bg-gray-50'}`}>
                Day {d}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-2">
            {dietPlan && Object.entries(dietPlan).map(([mealName, mealDesc], i) => (
              <div key={i} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-xl shadow-sm border border-emerald-100">🥗</div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 mb-0.5">{mealName}</p>
                    <h4 className="font-bold text-slate-900 text-sm">{String(mealDesc)}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition-colors shadow-sm">
            View Full Diet Plan
          </button>
        </div>

        <div className="col-span-12 md:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-6">Macros</h3>
            <div className="flex flex-col items-center gap-6">
              <div className="relative w-32 h-32 shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="16" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3b82f6" strokeWidth="16" strokeDasharray="251.2" strokeDashoffset="100" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="16" strokeDasharray="251.2" strokeDashoffset="180" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f59e0b" strokeWidth="16" strokeDasharray="251.2" strokeDashoffset="220" />
                </svg>
              </div>
              <div className="w-full space-y-3">
                <div className="flex justify-between items-center text-sm"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div><span className="text-gray-600 font-medium">Protein</span></div><span className="font-bold text-slate-900">120g</span></div>
                <div className="flex justify-between items-center text-sm"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-gray-600 font-medium">Carbs</span></div><span className="font-bold text-slate-900">250g</span></div>
                <div className="flex justify-between items-center text-sm"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div><span className="text-gray-600 font-medium">Fats</span></div><span className="font-bold text-slate-900">70g</span></div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500 text-white rounded-2xl p-6 shadow-sm shadow-emerald-500/20">
            <p className="text-emerald-100 text-sm font-medium mb-1">Water Intake</p>
            <h3 className="text-4xl font-bold mb-1">2.7 <span className="text-lg font-normal">L / day</span></h3>
            <p className="text-sm font-medium text-emerald-100">Goal</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
