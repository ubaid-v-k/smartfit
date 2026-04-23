"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  Flame, Calendar, Award, Zap, 
  TrendingUp, Activity, CheckCircle2,
  Trophy, Star, Heart
} from "lucide-react";
import { motion } from "framer-motion";

export default function Streaks() {
  const { streak } = useStore();

  const days = [
    { day: 'Mon', active: true },
    { day: 'Tue', active: true },
    { day: 'Wed', active: true },
    { day: 'Thu', active: true },
    { day: 'Fri', active: true },
    { day: 'Sat', active: true },
    { day: 'Sun', active: false },
  ];

  const badges = [
    { name: 'Early Bird', icon: <Zap className="text-yellow-500" />, desc: 'Workout before 7 AM', earned: true },
    { name: 'Water Master', icon: <Activity className="text-blue-500" />, desc: 'Hit water goal 7 days', earned: true },
    { name: 'Power Lifter', icon: <Flame className="text-orange-500" />, desc: 'Logged 5 strength sessions', earned: false },
    { name: 'Sleep King', icon: <Star className="text-purple-500" />, desc: '8h sleep for 5 days', earned: false },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8 pb-20">
        
        {/* Header */}
        <div className="col-span-12">
           <div className="flex justify-between items-end mb-10">
              <div>
                 <h1 className="text-3xl font-black text-slate-900 mb-2">My Streaks & Badges</h1>
                 <p className="text-sm font-medium text-slate-400">Consistency is the key to progress. Keep the flame alive!</p>
              </div>
           </div>
        </div>

        {/* Big Streak Card */}
        <div className="col-span-12 lg:col-span-7">
           <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm relative overflow-hidden h-full flex flex-col justify-center">
              <div className="relative z-10">
                 <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/20">
                       <Flame size={32} />
                    </div>
                    <div>
                       <h2 className="text-5xl font-black text-slate-900 tracking-tighter">{streak} Days</h2>
                       <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Current Workout Streak</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-7 gap-3 mb-10">
                    {days.map((d, i) => (
                      <div key={i} className="text-center">
                         <div className={`w-full aspect-square rounded-2xl flex items-center justify-center mb-2 transition-all ${d.active ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-slate-50 text-slate-300'}`}>
                            <CheckCircle2 size={d.active ? 20 : 16} />
                         </div>
                         <p className="text-[10px] font-black text-slate-400 uppercase">{d.day}</p>
                      </div>
                    ))}
                 </div>

                 <div className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 flex items-center justify-between">
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Personal Best</p>
                       <p className="text-xl font-black text-slate-900">12 Days</p>
                    </div>
                    <div className="flex -space-x-3">
                       {[1,2,3,4].map(i => (
                         <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200" />
                       ))}
                       <div className="w-10 h-10 rounded-full border-4 border-white bg-orange-500 flex items-center justify-center text-[10px] font-black text-white">+5</div>
                    </div>
                 </div>
              </div>

              {/* Decorative */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 blur-[100px] rounded-full -mr-20 -mt-20" />
           </div>
        </div>

        {/* Milestones Right */}
        <div className="col-span-12 lg:col-span-5">
           <div className="bg-slate-900 rounded-[40px] p-10 text-white shadow-xl h-full flex flex-col justify-between">
              <div>
                 <div className="flex items-center gap-2 mb-8">
                    <Trophy className="text-yellow-500" size={24} />
                    <span className="text-xs font-black uppercase tracking-widest">Upcoming Reward</span>
                 </div>
                 <h3 className="text-3xl font-black mb-4">15-Day Milestone</h3>
                 <p className="text-sm font-medium text-slate-400 mb-8 leading-relaxed">
                    Complete 15 consecutive days of logging to unlock the "Elite Athlete" profile badge and a personalized advanced workout split.
                 </p>
                 
                 <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                       <span>Progress</span>
                       <span>{Math.round((streak / 15) * 100)}%</span>
                    </div>
                    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: `${(streak / 15) * 100}%` }} className="h-full bg-emerald-500" />
                    </div>
                 </div>
              </div>
              
              <div className="mt-10 p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-4">
                 <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Award className="text-yellow-500" size={24} />
                 </div>
                 <div>
                    <p className="text-xs font-black">Elite Status</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">3 days left</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Badges Grid */}
        <div className="col-span-12">
           <h3 className="text-xl font-black text-slate-900 mb-8">Hall of Fame</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {badges.map((badge, i) => (
                <div key={i} className={`bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm text-center flex flex-col items-center group transition-all hover:shadow-xl ${!badge.earned && 'opacity-50 grayscale'}`}>
                   <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {badge.icon}
                   </div>
                   <h4 className="font-black text-slate-900 mb-1">{badge.name}</h4>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-6">{badge.desc}</p>
                   {badge.earned ? (
                     <div className="text-[10px] font-black text-emerald-500 uppercase flex items-center gap-1">
                        <CheckCircle2 size={12} /> Earned
                     </div>
                   ) : (
                     <div className="text-[10px] font-black text-slate-300 uppercase">Locked</div>
                   )}
                </div>
              ))}
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
