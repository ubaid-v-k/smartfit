"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  Dumbbell, Play, Clock, Flame, 
  Sparkles, Target, Zap, ChevronRight,
  RefreshCcw, Info, CheckCircle2, Timer
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function WorkoutPlan() {
  const { profile } = useStore();
  const [loading, setLoading] = useState(false);
  const [workout, setWorkout] = useState<any>(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval: any;
    if (timerRunning) {
      interval = setInterval(() => setTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const generateWorkout = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      // Mocked response for demo
      setTimeout(() => {
        setWorkout([
          { name: "Bench Press", sets: 4, reps: 12, rest: "90s", difficulty: "Hard", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&auto=format&fit=crop" },
          { name: "Incline Dumbbell Press", sets: 4, reps: 12, rest: "60s", difficulty: "Medium", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=300&auto=format&fit=crop" },
          { name: "Cable Fly", sets: 3, reps: 15, rest: "60s", difficulty: "Medium", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=300&auto=format&fit=crop" },
          { name: "Push Ups", sets: 3, reps: 15, rest: "60s", difficulty: "Easy", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=300&auto=format&fit=crop" },
          { name: "Tricep Pushdown", sets: 3, reps: 12, rest: "45s", difficulty: "Medium", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=300&auto=format&fit=crop" },
          { name: "Skull Crushers", sets: 3, reps: 12, rest: "60s", difficulty: "Hard", img: "https://images.unsplash.com/photo-1598575211932-a16492376991?q=80&w=300&auto=format&fit=crop" },
        ]);
        setLoading(false);
      }, 1500);
    } catch (error) {
      setLoading(false);
    }
  };

  const modes = [
    { name: 'Home Workout', text: 'No Equipment' },
    { name: 'Gym Split', text: 'Full Access' },
    { name: 'Fat Burn', text: 'HIIT Style' },
    { name: 'Muscle Gain', text: 'Heavy Weight' },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8 pb-20">
        
        {/* Header Section */}
        <div className="col-span-12 lg:col-span-8">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm relative overflow-hidden h-full flex flex-col justify-center"
           >
              <div className="relative z-10">
                 <div className="flex items-center gap-2 mb-4">
                    <div className="bg-emerald-500 p-2 rounded-xl text-white shadow-lg shadow-emerald-500/20">
                       <Dumbbell size={20} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-emerald-600">AI Workout Generator</span>
                 </div>
                 <h1 className="text-4xl font-black text-slate-900 mb-6 leading-tight">AI Workout Planner</h1>
                 <p className="text-slate-500 font-medium max-w-lg mb-10">
                   Personalized workout plan based on your goal of <span className="text-emerald-500 font-black">{profile?.goal || "Lose Fat"}</span>. 
                   We analyze your current weight and fitness level to create the perfect split.
                 </p>
                 
                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                    {modes.map((m) => (
                      <button key={m.name} className="p-4 bg-slate-50 rounded-3xl border border-slate-100 text-left hover:border-emerald-500 transition-all group">
                         <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{m.text}</p>
                         <p className="text-xs font-black text-slate-900 group-hover:text-emerald-600">{m.name}</p>
                      </button>
                    ))}
                 </div>

                 <button 
                   onClick={generateWorkout}
                   disabled={loading}
                   className="flex items-center gap-3 bg-emerald-500 text-white px-10 py-5 rounded-[24px] font-black text-sm hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 disabled:opacity-50"
                 >
                    {loading ? <RefreshCcw className="animate-spin" size={18} /> : <Sparkles size={18} />}
                    {loading ? "Generating Plan..." : "Generate AI Workout"}
                 </button>
              </div>
              
              <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
                 <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover opacity-10 grayscale" alt="Gym" />
                 <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
              </div>
           </motion.div>
        </div>

        {/* Timer Widget */}
        <div className="col-span-12 lg:col-span-4">
           <div className="bg-slate-900 rounded-[40px] p-10 h-full text-white flex flex-col items-center justify-center text-center shadow-2xl shadow-slate-900/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-8 border-emerald-500 rounded-full animate-ping" />
              </div>

              <div className="relative z-10 w-full">
                 <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6">
                    <Timer size={32} className="text-emerald-400" />
                 </div>
                 <h2 className="text-6xl font-black mb-2 tracking-tighter tabular-nums">{formatTime(time)}</h2>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">Workout Time</p>
                 
                 <div className="flex gap-4">
                    <button 
                      onClick={() => setTimerRunning(!timerRunning)}
                      className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${timerRunning ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'}`}
                    >
                       {timerRunning ? 'Pause' : 'Start'}
                    </button>
                    <button 
                      onClick={() => { setTime(0); setTimerRunning(false); }}
                      className="px-6 py-4 bg-white/10 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-300 hover:bg-white/20 transition-all"
                    >
                       Reset
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Exercises Grid */}
        <div className="col-span-12">
           {workout ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {workout.map((ex: any, i: number) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="bg-white rounded-[40px] border border-gray-100 p-6 shadow-sm group hover:shadow-xl transition-all"
                  >
                     <div className="relative h-48 rounded-[32px] overflow-hidden mb-6">
                        <img src={ex.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={ex.name} />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-slate-900 shadow-sm uppercase tracking-tighter">
                           {ex.difficulty}
                        </div>
                        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors" />
                        <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 shadow-xl">
                           <Play size={20} className="ml-1" />
                        </button>
                     </div>
                     
                     <h4 className="text-xl font-black text-slate-900 mb-6 px-2">{ex.name}</h4>
                     
                     <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Sets</p>
                           <p className="text-sm font-black text-slate-900">{ex.sets}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Reps</p>
                           <p className="text-sm font-black text-slate-900">{ex.reps}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Rest</p>
                           <p className="text-sm font-black text-emerald-600">{ex.rest}</p>
                        </div>
                     </div>
                  </motion.div>
                ))}
             </div>
           ) : (
             <div className="bg-white rounded-[40px] p-20 border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                   <Dumbbell size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Ready to Start?</h3>
                <p className="text-sm font-medium text-slate-400 max-w-xs mb-10">Generate a custom plan based on your goal of <span className="text-emerald-500 font-bold">{profile?.goal || "Lose Fat"}</span>.</p>
                <div className="flex gap-4">
                   <div className="w-12 h-12 bg-emerald-50 rounded-2xl animate-bounce" />
                   <div className="w-12 h-12 bg-blue-50 rounded-2xl animate-bounce [animation-delay:0.2s]" />
                   <div className="w-12 h-12 bg-cyan-50 rounded-2xl animate-bounce [animation-delay:0.4s]" />
                </div>
             </div>
           )}
        </div>

      </div>
    </DashboardLayout>
  );
}
