"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  TrendingUp, Activity, Scale, Heart, 
  Calendar, ChevronRight, Sparkles, Zap,
  ArrowUpRight, Target, Flame
} from "lucide-react";
import { motion } from "framer-motion";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

export default function Progress() {
  const { profile, todayLog } = useStore();

  const data = [
    { name: 'Mon', weight: 75 },
    { name: 'Tue', weight: 74.5 },
    { name: 'Wed', weight: 74.8 },
    { name: 'Thu', weight: 74.2 },
    { name: 'Fri', weight: 73.8 },
    { name: 'Sat', weight: 73.5 },
    { name: 'Sun', weight: 73.2 },
  ];

  const calorieData = [
    { name: 'Mon', burn: 2400 },
    { name: 'Tue', burn: 1900 },
    { name: 'Wed', burn: 2200 },
    { name: 'Thu', burn: 2800 },
    { name: 'Fri', burn: 2100 },
    { name: 'Sat', burn: 2500 },
    { name: 'Sun', burn: 2300 },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8 pb-20">
        
        {/* Header */}
        <div className="col-span-12">
           <div className="flex justify-between items-end mb-10">
              <div>
                 <h1 className="text-3xl font-black text-slate-900 mb-2">Progress Tracking</h1>
                 <p className="text-sm font-medium text-slate-400">Detailed overview of your fitness journey and achievements</p>
              </div>
              <div className="flex gap-4">
                 <button className="bg-white border border-gray-100 px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-all">
                    <Calendar size={18} />
                    Last 30 Days
                 </button>
                 <button className="bg-emerald-500 text-white px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all">
                    <Zap size={18} />
                    Sync Data
                 </button>
              </div>
           </div>
        </div>

        {/* Main Chart: Weight Progress */}
        <div className="col-span-12 lg:col-span-8">
           <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start mb-10 relative z-10">
                 <div>
                    <h3 className="text-xl font-black text-slate-900 mb-1">Weight Journey</h3>
                    <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Down 1.8kg this week</p>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl text-center border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">Target</p>
                    <p className="text-sm font-black text-slate-900">{profile?.target_weight || 70} kg</p>
                 </div>
              </div>

              <div className="h-[350px] w-full relative z-10">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                       <defs>
                          <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                             <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                       <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                       <Tooltip 
                         contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                         cursor={{ stroke: '#10b981', strokeWidth: 2, strokeDasharray: '5 5' }}
                       />
                       <Area type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorWeight)" />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>

        {/* Side Widget: Metrics */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
           <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-xl shadow-slate-900/20">
              <h3 className="font-black mb-6">Achievement Progress</h3>
              <div className="space-y-6">
                 {[
                   { label: 'Weight Goal', val: '82%', color: 'bg-emerald-500' },
                   { label: 'Workout Streak', val: '65%', color: 'bg-blue-500' },
                   { label: 'Nutrition Score', val: '90%', color: 'bg-orange-500' },
                 ].map((goal) => (
                   <div key={goal.label} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                         <span>{goal.label}</span>
                         <span>{goal.val}</span>
                      </div>
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                         <motion.div initial={{ width: 0 }} animate={{ width: goal.val }} className={`h-full ${goal.color}`} />
                      </div>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-8 py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">View All Badges</button>
           </div>

           <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6">Daily Average</h3>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <p className="text-[10px] font-black text-emerald-600 uppercase mb-1">Calories</p>
                    <p className="text-xl font-black text-slate-900">2,140</p>
                 </div>
                 <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-600 uppercase mb-1">Water</p>
                    <p className="text-xl font-black text-slate-900">2.8L</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Bottom Chart: Calorie Burn */}
        <div className="col-span-12 lg:col-span-6">
           <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm h-full">
              <div className="flex justify-between items-center mb-10">
                 <h3 className="text-lg font-black text-slate-900">Calorie Burned</h3>
                 <TrendingUp size={18} className="text-emerald-500" />
              </div>
              <div className="h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={calorieData}>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                       <YAxis hide />
                       <Tooltip contentStyle={{ borderRadius: '20px', border: 'none' }} />
                       <Line type="stepAfter" dataKey="burn" stroke="#34d399" strokeWidth={3} dot={false} />
                    </LineChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>

        {/* Side Story: Milestones */}
        <div className="col-span-12 lg:col-span-6">
           <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm h-full">
              <h3 className="text-lg font-black text-slate-900 mb-10">Recent Milestones</h3>
              <div className="space-y-6">
                 {[
                   { title: '7 Day Streak!', date: 'Today', icon: <Flame className="text-orange-500" />, desc: 'You haven\'t missed a workout in a week.' },
                   { title: 'Target Weight!', date: '2 days ago', icon: <Target className="text-emerald-500" />, desc: 'You reached your first weight milestone of 75kg.' },
                   { title: '10k Steps Master', date: '5 days ago', icon: <Zap className="text-blue-500" />, desc: 'Completed 10,000 steps for 5 consecutive days.' },
                 ].map((m, i) => (
                   <div key={i} className="flex gap-6 group cursor-pointer">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-50 group-hover:scale-110 transition-all">
                         {m.icon}
                      </div>
                      <div className="flex-1 pb-6 border-b border-slate-50 group-last:border-none">
                         <div className="flex justify-between items-center mb-1">
                            <h4 className="font-black text-slate-900 text-sm">{m.title}</h4>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">{m.date}</span>
                         </div>
                         <p className="text-xs font-medium text-slate-400">{m.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
