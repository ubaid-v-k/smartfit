"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  TrendingUp, Activity, Droplets, Zap, 
  Scale, Flame, Footprints, Moon, Sparkles,
  ChevronRight, Calendar, ArrowUpRight, Dumbbell, Utensils
} from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function Dashboard() {
  const { profile, todayLog, streak } = useStore();

  const weight = profile?.weight || 75;
  const height = profile?.height || 175;
  const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);
  const bmiStatus = parseFloat(bmi) < 18.5 ? "Underweight" : parseFloat(bmi) < 25 ? "Healthy" : parseFloat(bmi) < 30 ? "Overweight" : "Obese";

  const weightData = [
    { name: 'Mon', weight: weight + 1.2 },
    { name: 'Tue', weight: weight + 0.8 },
    { name: 'Wed', weight: weight + 1.1 },
    { name: 'Thu', weight: weight + 0.5 },
    { name: 'Fri', weight: weight + 0.2 },
    { name: 'Sat', weight: weight - 0.1 },
    { name: 'Sun', weight: weight },
  ];

  const calorieData = [
    { name: 'Mon', cal: 2100 },
    { name: 'Tue', cal: 1900 },
    { name: 'Wed', cal: 2200 },
    { name: 'Thu', cal: 1850 },
    { name: 'Fri', cal: 2300 },
    { name: 'Sat', cal: 2000 },
    { name: 'Sun', cal: 2150 },
  ];

  const stats = [
    { label: "BMI", value: bmi, sub: bmiStatus, icon: <Activity className="text-blue-500" />, bg: "bg-blue-50" },
    { label: "Weight", value: `${weight} kg`, sub: "Logged Today", icon: <Scale className="text-emerald-500" />, bg: "bg-emerald-50" },
    { label: "Water", value: `${todayLog?.water_intake || 0} L`, sub: `Goal: ${profile?.water_target || 3}L`, icon: <Droplets className="text-cyan-500" />, bg: "bg-cyan-50" },
    { label: "Steps", value: todayLog?.steps?.toLocaleString() || "0", sub: "Goal: 10,000", icon: <Footprints className="text-orange-500" />, bg: "bg-orange-50" },
    { label: "Sleep", value: `${todayLog?.sleep_hours || 0} h`, sub: "Goal: 8h", icon: <Moon className="text-purple-500" />, bg: "bg-purple-50" },
    { label: "Calories", value: todayLog?.calories_consumed || "0", sub: "Daily Avg", icon: <Flame className="text-rose-500" />, bg: "bg-rose-50" },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8 pb-10">
        
        {/* Hero Section */}
        <div className="col-span-12 lg:col-span-8">
           <motion.div 
             initial={{ scale: 0.95, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 rounded-[40px] p-10 text-white shadow-2xl min-h-[400px] flex flex-col justify-center"
           >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                   <div className="bg-emerald-500 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Premium AI Coach</div>
                   <div className="text-slate-400 text-xs font-bold flex items-center gap-1">
                      <Calendar size={14} /> {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                   </div>
                </div>
                
                <h1 className="text-5xl font-black mb-4 leading-tight">Welcome back, <br/> {profile?.full_name?.split(' ')[0] || "Athlete"} 👋</h1>
                <p className="text-slate-400 font-medium max-w-md mb-10 text-lg">
                   Your body is built daily. Stay consistent and unlock your full potential today.
                </p>

                <div className="flex flex-wrap gap-4">
                   <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-2 group">
                      Start Workout <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </button>
                   <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-black text-sm transition-all flex items-center gap-2">
                      <Sparkles size={18} className="text-emerald-400" /> AI Advice
                   </button>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full -mr-40 -mt-40"></div>
              <img 
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?q=80&w=800&auto=format&fit=crop" 
                className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-60 mix-blend-screen hidden lg:block rounded-l-[100px]"
                alt="Fitness Model"
              />
           </motion.div>
        </div>

        {/* Profile Quick Card */}
        <div className="col-span-12 lg:col-span-4">
           <div className="bg-white rounded-[40px] border border-gray-100 p-8 h-full shadow-sm">
              <div className="flex justify-between items-start mb-8">
                 <h3 className="font-black text-slate-900">Health Profile</h3>
                 <button className="text-emerald-500 hover:bg-emerald-50 p-2 rounded-xl transition-colors">
                    <ArrowUpRight size={20} />
                 </button>
              </div>

              <div className="flex items-center gap-4 mb-8 bg-slate-50 p-4 rounded-3xl border border-slate-100">
                 <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl font-black">
                    {profile?.full_name?.charAt(0) || "S"}
                 </div>
                 <div>
                    <h4 className="font-black text-slate-900">{profile?.full_name || "New Athlete"}</h4>
                    <p className="text-xs font-bold text-emerald-500">{profile?.goal || "Lose Fat"}</p>
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex justify-between items-center p-4 bg-orange-50 rounded-2xl border border-orange-100">
                    <div className="flex items-center gap-3">
                       <Flame className="text-orange-500" size={18} />
                       <span className="text-xs font-black text-slate-700">Day Streak</span>
                    </div>
                    <span className="text-xl font-black text-orange-600">{streak}</span>
                 </div>
                 <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <div className="flex items-center gap-3">
                       <Scale className="text-blue-500" size={18} />
                       <span className="text-xs font-black text-slate-700">Current Weight</span>
                    </div>
                    <span className="text-xl font-black text-blue-600">{profile?.weight} kg</span>
                 </div>
                 <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <div className="flex items-center gap-3">
                       <Zap className="text-emerald-500" size={18} />
                       <span className="text-xs font-black text-slate-700">Goal Progress</span>
                    </div>
                    <span className="text-xl font-black text-emerald-600">82%</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="col-span-12">
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col items-center text-center group transition-all"
                >
                   <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      {stat.icon}
                   </div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">{stat.label}</p>
                   <h4 className="text-xl font-black text-slate-900 mb-1">{stat.value}</h4>
                   <p className="text-[10px] font-bold text-emerald-500">{stat.sub}</p>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Charts Section */}
        <div className="col-span-12 lg:col-span-8">
           <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                 <div>
                    <h3 className="font-black text-slate-900 text-lg">Weight Trend</h3>
                    <p className="text-xs font-medium text-slate-400 tracking-tight">Your progress over the last 7 days</p>
                 </div>
                 <div className="flex gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                    <button className="px-3 py-1 text-[10px] font-bold bg-white shadow-sm rounded-lg text-slate-900">7 Days</button>
                    <button className="px-3 py-1 text-[10px] font-bold text-slate-400 hover:text-slate-600">Month</button>
                 </div>
              </div>
              <div className="h-[300px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weightData}>
                       <defs>
                          <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                             <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                       <YAxis hide />
                       <Tooltip 
                         contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                         cursor={{ stroke: '#10b981', strokeWidth: 2, strokeDasharray: '5 5' }}
                       />
                       <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={4} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                    </LineChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>

        {/* Calorie Overview */}
        <div className="col-span-12 lg:col-span-4">
           <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm h-full flex flex-col">
              <div className="mb-8">
                 <h3 className="font-black text-slate-900 text-lg">Daily Calories</h3>
                 <p className="text-xs font-medium text-slate-400">Weekly intake comparison</p>
              </div>
              <div className="flex-1 min-h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={calorieData}>
                       <Bar dataKey="cal" fill="#10b981" radius={[8, 8, 8, 8]} barSize={20} />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                       <YAxis hide />
                       <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '16px', border: 'none' }} />
                    </BarChart>
                 </ResponsiveContainer>
              </div>
              <div className="mt-6 p-4 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center justify-between">
                 <div>
                    <p className="text-[10px] font-black text-emerald-600 uppercase">Average</p>
                    <p className="text-lg font-black text-slate-900">2,100 <span className="text-[10px] text-slate-400 font-bold">kcal</span></p>
                 </div>
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-emerald-500 shadow-sm">
                    <TrendingUp size={18} />
                 </div>
              </div>
           </div>
        </div>

        {/* Smart Widgets Section */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                 <h4 className="font-black text-slate-900">Today's Workout</h4>
                 <div className="w-8 h-8 bg-emerald-50 text-emerald-500 rounded-lg flex items-center justify-center"><Dumbbell size={16} /></div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                 <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=200&auto=format&fit=crop" className="w-20 h-20 rounded-2xl object-cover" alt="workout" />
                 <div>
                    <p className="font-black text-slate-900 text-sm">Push Day Routine</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">45 Mins • High Intensity</p>
                 </div>
              </div>
              <button className="w-full py-3 bg-emerald-500 text-white rounded-2xl font-black text-xs hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20">Start Workout</button>
           </div>

           <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                 <h4 className="font-black text-slate-900">Today's Meal</h4>
                 <div className="w-8 h-8 bg-cyan-50 text-cyan-500 rounded-lg flex items-center justify-center"><Utensils size={16} /></div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                 <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format&fit=crop" className="w-20 h-20 rounded-2xl object-cover" alt="meal" />
                 <div>
                    <p className="font-black text-slate-900 text-sm">Grilled Salmon Salad</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Lunch • 450 Kcal</p>
                 </div>
              </div>
              <button className="w-full py-3 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">View Meal Plan</button>
           </div>

           <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 p-8 rounded-[40px] text-white shadow-lg shadow-emerald-500/20 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-4">
                 <Sparkles size={20} />
                 <span className="text-xs font-black uppercase tracking-widest">AI Reminder</span>
              </div>
              <p className="text-sm font-bold leading-relaxed mb-6">
                 "You haven't hit your water goal yet! Drink 2 more glasses to stay hydrated and keep your metabolism high."
              </p>
              <div className="flex items-center justify-between">
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-emerald-500 bg-white/20 backdrop-blur-sm" />
                    ))}
                 </div>
                 <div className="flex items-center gap-1">
                    <span className="text-[10px] font-black uppercase">Progress Score</span>
                    <span className="text-xl font-black">72</span>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
