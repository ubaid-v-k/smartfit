"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { ArrowRight, Info } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Workout() {
  const [workoutPlan, setWorkoutPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState("Monday");

  useEffect(() => {
    // Calling local Next.js API with a default profile
    axios.post("/api/generate-workout", {
      age: 25,
      gender: "male",
      weight: 70,
      height: 175,
      goal: "gain_muscle",
      activity_level: "medium"
    })
      .then(res => {
        setWorkoutPlan(res.data);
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Your Workout Plan</h1>
        <p className="text-gray-500 text-sm">4 Days Split Plan - Beginner</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-8 space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {workoutPlan && Object.keys(workoutPlan).map((day, i) => (
              <div key={i} onClick={() => setActiveDay(day)} className={`px-4 py-3 rounded-xl border cursor-pointer transition-all whitespace-nowrap ${activeDay === day ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20' : 'bg-white border-gray-200 text-slate-700 hover:bg-gray-50'}`}>
                <p className={`text-xs font-bold ${activeDay === day ? 'text-emerald-100' : 'text-gray-500'}`}>{day}</p>
                <p className="font-semibold text-sm">{workoutPlan[day]}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6">
            <h3 className="font-bold text-slate-900 mb-2">{activeDay}</h3>
            <p className="text-gray-600 mb-6">{workoutPlan[activeDay]}</p>
            <div className="flex items-center gap-4 p-4 border border-emerald-100 bg-emerald-50 rounded-xl">
               <Info size={24} className="text-emerald-500 shrink-0" />
               <p className="text-sm text-emerald-800">Complete this routine for 3 sets of 10-15 repetitions each. Keep rest periods under 90 seconds.</p>
            </div>
          </div>
          
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition-colors shadow-sm">
            View Full Plan
          </button>
        </div>

        <div className="col-span-12 md:col-span-4 space-y-6">
          <img src="https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=250&fit=crop&q=80" alt="Pushups" className="w-full h-48 object-cover rounded-2xl shadow-sm" />
          
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Info size={18} className="text-blue-400" /> Tips</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-2">• <span>Warm up before workout</span></li>
              <li className="flex gap-2">• <span>Stay hydrated</span></li>
              <li className="flex gap-2">• <span>Focus on form</span></li>
              <li className="flex gap-2">• <span>Rest 60-90 sec between sets</span></li>
            </ul>
          </div>

          <div className="bg-emerald-500 text-white rounded-2xl p-6 shadow-sm shadow-emerald-500/20">
            <p className="text-emerald-100 text-sm font-medium mb-1">Burn Estimate</p>
            <h3 className="text-4xl font-bold mb-1">320 <span className="text-lg font-normal">kcal</span></h3>
            <p className="text-sm font-medium text-emerald-100">Total</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
