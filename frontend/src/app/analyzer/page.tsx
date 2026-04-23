"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  FileText, Download, Activity, Target, 
  AlertCircle, TrendingUp, Heart, Zap,
  CheckCircle2, Info, ArrowRight, Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

export default function Analyzer() {
  const { profile } = useStore();

  const healthScore = [
    { name: 'Score', value: 72, fill: '#10b981' },
    { name: 'Remaining', value: 28, fill: '#f1f5f9' },
  ];

  const radarData = [
    { subject: 'Consistency', A: 80, fullMark: 100 },
    { subject: 'Sleep', A: 70, fullMark: 100 },
    { subject: 'Hydration', A: 90, fullMark: 100 },
    { subject: 'Nutrition', A: 65, fullMark: 100 },
    { subject: 'Activity', A: 85, fullMark: 100 },
  ];

  const calculateBMI = () => {
    if (!profile?.height || !profile?.weight) return 0;
    const h = profile.height / 100;
    return (profile.weight / (h * h)).toFixed(1);
  };

  const calculateBMR = () => {
    if (!profile?.weight || !profile?.height || !profile?.age) return 1800;
    const { weight, height, age, gender } = profile;
    if (gender === 'Male') {
      return Math.round(10 * weight + 6.25 * height - 5 * age + 5);
    } else {
      return Math.round(10 * weight + 6.25 * height - 5 * age - 161);
    }
  };

  const bmiValue = calculateBMI();
  const bmrValue = calculateBMR();
  const bmiStatus = parseFloat(bmiValue as string) < 18.5 ? "Underweight" : parseFloat(bmiValue as string) < 25 ? "Normal" : "Overweight";

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto pb-20">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
           <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">Health Analysis Report</h1>
              <p className="text-sm font-medium text-slate-400">Personalized health overview based on your profile</p>
           </div>
           <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-all">
              <Download size={18} />
              Download PDF
           </button>
        </div>

        <div className="grid grid-cols-12 gap-8">
           
           {/* Health Score Circle */}
           <div className="col-span-12 lg:col-span-4 space-y-8">
              <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm text-center flex flex-col items-center">
                 <h3 className="font-black text-slate-900 mb-8 self-start">Health Score</h3>
                 <div className="relative w-48 h-48 mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                          <Pie
                            data={healthScore}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            startAngle={90}
                            endAngle={450}
                          >
                             {healthScore.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.fill} />
                             ))}
                          </Pie>
                       </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                       <span className="text-5xl font-black text-slate-900 leading-none">72</span>
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">/ 100</span>
                    </div>
                 </div>
                 <p className="text-xs font-bold text-slate-500 max-w-[200px] mb-8">
                    You are doing great! Keep following your plan to hit 80 next month.
                 </p>
                 <div className="w-full p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                    <span className="text-[10px] font-black text-emerald-600 uppercase">Status</span>
                    <span className="text-xs font-black text-slate-900">Health Improving</span>
                 </div>
              </div>

              {/* BMI & BMR Mini Cards */}
              <div className="grid grid-cols-2 gap-6">
                 <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">BMI</p>
                    <h4 className="text-2xl font-black text-slate-900 mb-1">{bmiValue}</h4>
                    <p className={`text-[10px] font-bold uppercase ${bmiStatus === 'Normal' ? 'text-emerald-500' : 'text-orange-500'}`}>{bmiStatus}</p>
                 </div>
                 <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">BMR</p>
                    <h4 className="text-2xl font-black text-slate-900 mb-1">{bmrValue.toLocaleString()}</h4>
                    <p className="text-[10px] font-bold text-blue-500 uppercase">kcal/day</p>
                 </div>
              </div>
           </div>

           {/* Analysis Details */}
           <div className="col-span-12 lg:col-span-8 space-y-8">
              
              {/* Radar Chart Section */}
              <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
                 <div className="flex justify-between items-center mb-10">
                    <h3 className="font-black text-slate-900 flex items-center gap-2">
                       <TrendingUp size={18} className="text-emerald-500" /> Performance Analysis
                    </h3>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full border border-slate-100 text-[10px] font-bold text-slate-400">
                       <Zap size={10} className="text-emerald-500" /> Weekly Refresh
                    </div>
                 </div>
                 
                 <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="w-full md:w-1/2 h-[300px]">
                       <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                             <PolarGrid stroke="#f1f5f9" />
                             <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                             <Radar
                                name="Health"
                                dataKey="A"
                                stroke="#10b981"
                                fill="#10b981"
                                fillOpacity={0.4}
                             />
                          </RadarChart>
                       </ResponsiveContainer>
                    </div>
                    <div className="flex-1 space-y-6">
                       <div className="space-y-2">
                          <div className="flex justify-between items-end">
                             <span className="text-xs font-black text-slate-900">Metabolic Health</span>
                             <span className="text-[10px] font-black text-emerald-500">85%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                             <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-emerald-500" />
                          </div>
                       </div>
                       <div className="space-y-2">
                          <div className="flex justify-between items-end">
                             <span className="text-xs font-black text-slate-900">Cardio Fitness</span>
                             <span className="text-[10px] font-black text-blue-500">70%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                             <motion.div initial={{ width: 0 }} animate={{ width: '70%' }} className="h-full bg-blue-500" />
                          </div>
                       </div>
                       <div className="space-y-2">
                          <div className="flex justify-between items-end">
                             <span className="text-xs font-black text-slate-900">Muscle Recovery</span>
                             <span className="text-[10px] font-black text-orange-500">65%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                             <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-orange-500" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* AI Recommendations */}
              <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-xl shadow-slate-900/20 relative overflow-hidden">
                 <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                       <div className="bg-emerald-500 p-2 rounded-xl text-white">
                          <Sparkles size={18} />
                       </div>
                       <span className="text-xs font-black uppercase tracking-widest text-emerald-400">AI Recommendation</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-4">
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-emerald-400" />
                             </div>
                             <p className="text-sm font-medium text-slate-300">Your goal is <span className="text-emerald-400 font-bold">{profile?.goal}</span>. We've optimized your macros.</p>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-emerald-400" />
                             </div>
                             <p className="text-sm font-medium text-slate-300">Targeting <span className="text-emerald-400 font-bold">{profile?.target_weight}kg</span>. Consistency is key to success.</p>
                          </div>
                       </div>
                       <div className="space-y-4">
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                                <AlertCircle size={14} className="text-rose-400" />
                             </div>
                             <p className="text-sm font-medium text-slate-300">Drink more water daily (target: {profile?.water_target}L) to boost recovery.</p>
                          </div>
                          <div className="flex items-start gap-4">
                             <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-emerald-400" />
                             </div>
                             <p className="text-sm font-medium text-slate-300">Focus on {profile?.workout_preference} workouts to maintain your streak.</p>
                          </div>
                       </div>
                    </div>

                    <button className="mt-10 flex items-center gap-2 text-xs font-black text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-widest group">
                       View detailed diet plan <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                 </div>
                 
                 {/* Decorative */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full -mr-20 -mt-20" />
                 <img src="https://api.dicebear.com/7.x/bottts/svg?seed=smart-ai" className="absolute -right-4 -bottom-4 w-32 h-32 opacity-20 grayscale" alt="AI" />
              </div>

           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
