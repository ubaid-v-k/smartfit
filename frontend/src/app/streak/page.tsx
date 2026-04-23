"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { Check, Flame } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Streak() {
  const [streak, setStreak] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/get-streak")
      .then(res => {
        setStreak(res.data);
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
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Keep Your Streak Alive! <Flame className="inline text-orange-500" size={24}/></h1>
        <p className="text-gray-500 text-sm">Consistency is the key to success.</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-5 space-y-6">
          {/* Current Streak */}
          <div className="bg-emerald-500 rounded-2xl p-8 text-white flex items-center justify-between shadow-lg shadow-emerald-500/20 relative overflow-hidden">
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 opacity-20">
              <Flame size={180} />
            </div>
            <div className="relative z-10">
              <p className="text-emerald-100 font-medium mb-2">Current Streak</p>
              <h2 className="text-5xl font-bold mb-2">{streak?.current_streak || 0} Days</h2>
              <p className="text-emerald-100 text-sm">Great going!</p>
            </div>
            <div className="relative z-10 bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <Flame size={48} className="text-yellow-400" fill="currentColor" />
            </div>
          </div>

          {/* Today's Habits */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4">Today's Habits</h3>
            <div className="space-y-4">
              {[
                { title: "Workouts", status: "Completed", icon: "🏋️‍♂️", done: true },
                { title: "Drink 2.5L Water", status: "2.7 / 2.5 L", icon: "💧", done: true },
                { title: "Track Calories", status: "Completed", icon: "🥗", done: true },
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-50 border border-gray-100 rounded-xl flex items-center justify-center text-lg">{h.icon}</div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{h.title}</h4>
                      <p className={`text-xs ${h.done ? 'text-emerald-500 font-medium' : 'text-gray-500'}`}>{h.status}</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${h.done ? 'bg-emerald-500 text-white' : 'border-2 border-gray-200'}`}>
                    {h.done && <Check size={14} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 space-y-6">
          {/* Badges */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-6">Badges</h3>
            <div className="flex gap-8">
              {[
                { name: "7 Days Streak", active: true },
                { name: "30 Days Streak", active: true },
                { name: "Consistency Master", active: true }
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm border border-orange-100 ${b.active ? 'bg-orange-50' : 'bg-gray-50 opacity-50 grayscale'}`}>
                    🏅
                  </div>
                  <p className="text-xs font-bold text-center text-slate-700 max-w-[60px]">{b.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-900">Calendar</h3>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <span className="text-gray-400">&lt;</span>
                June 2026
                <span className="text-gray-400">&gt;</span>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                <div key={d} className="text-xs font-bold text-gray-400">{d}</div>
              ))}
              
              {/* Fill empty start days */}
              <div></div><div></div>
              
              {Array.from({ length: 30 }).map((_, i) => {
                const day = i + 1;
                // Mock active days matches image
                const isActive = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27].includes(day);
                return (
                  <div key={day} className="flex justify-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${isActive ? 'bg-emerald-500 text-white font-bold shadow-sm shadow-emerald-500/30' : 'text-slate-600 font-medium'}`}>
                      {day}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
