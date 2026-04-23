"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  User, Camera, Save, CheckCircle, 
  MapPin, Globe, Activity, Heart,
  Shield, Weight, Target, Clock,
  Droplets, Footprints, Smile
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Profile() {
  const { profile, updateProfile, todayLog, updateDailyLog } = useStore();
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const avatars = [
    { id: 'ath-m', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=athlete-m', category: 'Athlete' },
    { id: 'ath-f', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=athlete-f', category: 'Athlete' },
    { id: 'ani-m', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=anime-m', category: 'Anime' },
    { id: 'ani-f', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=anime-f', category: 'Anime' },
    { id: 'war-m', url: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=warrior-m', category: 'Warrior' },
    { id: 'war-f', url: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=warrior-f', category: 'Warrior' },
    { id: 'bus-m', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=biz-m', category: 'Business' },
    { id: 'bus-f', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=biz-f', category: 'Business' },
    { id: 'teen-m', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teen-m', category: 'Teen' },
    { id: 'teen-f', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teen-f', category: 'Teen' },
    { id: 'sen-m', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=senior-m', category: 'Senior' },
    { id: 'sen-f', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=senior-f', category: 'Senior' },
  ];

  const categories = ['Athlete', 'Anime', 'Teen', 'Senior', 'Male', 'Female'];
  const [activeCat, setActiveCat] = useState('Athlete');

  const handleSave = async () => {
    setSaving(true);
    // Simulate save
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto pb-20">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
           <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">My Profile</h1>
              <p className="text-sm font-medium text-slate-400">Manage your personal and fitness information</p>
           </div>
           <button 
             onClick={handleSave}
             disabled={saving}
             className="bg-emerald-500 text-white px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all disabled:opacity-50"
           >
              {saving ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : success ? <CheckCircle size={18} /> : <Save size={18} />}
              {success ? "Saved Changes!" : "Save Changes"}
           </button>
        </div>

        <div className="grid grid-cols-12 gap-8">
           
           {/* Left Column: Avatar & Quick Info */}
           <div className="col-span-12 lg:col-span-4 space-y-8">
              <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm text-center">
                 <div className="relative inline-block mb-6">
                    <div className="w-32 h-32 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-[40px] p-1 shadow-xl">
                       <div className="w-full h-full bg-white rounded-[38px] overflow-hidden">
                          <img src={profile?.avatar_url || avatars[0].url} alt="Avatar" className="w-full h-full object-cover" />
                       </div>
                    </div>
                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center border-4 border-white hover:scale-110 transition-transform">
                       <Camera size={18} />
                    </button>
                 </div>
                 <h2 className="text-xl font-black text-slate-900 mb-1">{profile?.full_name || "New Athlete"}</h2>
                 <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-6">Persona <span className="text-slate-300 ml-2">ID: {profile?.id || "---"}</span></p>
                 <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border border-emerald-100">Level 1</div>
                    <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border border-blue-100">Standard Member</div>
                 </div>
                 <hr className="border-slate-50 mb-8" />
                 
                 <div className="flex flex-wrap gap-2 mb-6">
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setActiveCat(cat)}
                        className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter transition-all ${activeCat === cat ? 'bg-emerald-500 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                      >
                         {cat}
                      </button>
                    ))}
                 </div>

                 <div className="grid grid-cols-4 gap-3">
                    {avatars.filter(a => a.category === activeCat || (activeCat === 'Male' && a.id.includes('-m')) || (activeCat === 'Female' && a.id.includes('-f'))).map((av) => (
                      <button 
                        key={av.id}
                        onClick={() => updateProfile({ avatar_url: av.url })}
                        className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all ${profile?.avatar_url === av.url ? 'border-emerald-500 scale-105' : 'border-transparent hover:border-slate-200'}`}
                      >
                         <img src={av.url} alt={av.category} className="w-full h-full object-cover" />
                      </button>
                    ))}
                 </div>
                 <button className="mt-6 w-full py-3 border-2 border-dashed border-slate-100 text-slate-400 rounded-2xl font-black text-[10px] uppercase hover:border-emerald-200 hover:text-emerald-500 transition-all">Upload Custom Photo</button>
              </div>

              {/* Body Goals Widget */}
              <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
                 <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2">
                    <Target size={18} className="text-emerald-500" /> Body Goals
                 </h3>
                 <div className="space-y-6">
                    <div>
                       <div className="flex justify-between text-xs font-bold mb-2">
                          <span className="text-slate-400 uppercase">Target Weight</span>
                          <span className="text-slate-900">{profile?.target_weight || 65} kg</span>
                       </div>
                       <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '82%' }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                          />
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-tighter">Target Date</p>
                          <p className="text-xs font-black text-slate-900">30 Aug 2024</p>
                       </div>
                       <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-tighter">Purpose</p>
                          <p className="text-xs font-black text-emerald-500 uppercase">{profile?.goal || "Fat Loss"}</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Right Column: Edit Forms */}
           <div className="col-span-12 lg:col-span-8 space-y-8">
              
              {/* Personal Details Section */}
              <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
                 <h3 className="font-black text-slate-900 mb-8 flex items-center gap-2">
                    <User size={18} className="text-emerald-500" /> Personal Details
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                       <input 
                         type="text" 
                         value={profile?.full_name || ""}
                         onChange={(e) => updateProfile({ full_name: e.target.value })}
                         className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20" 
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Age</label>
                          <input 
                            type="number" 
                            value={profile?.age || ""}
                            onChange={(e) => updateProfile({ age: parseInt(e.target.value) })}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20" 
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                          <select 
                            value={profile?.gender || ""}
                            onChange={(e) => updateProfile({ gender: e.target.value })}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20"
                          >
                             <option value="Male">Male</option>
                             <option value="Female">Female</option>
                             <option value="Other">Other</option>
                          </select>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Height (cm)</label>
                          <input 
                            type="number" 
                            value={profile?.height || ""}
                            onChange={(e) => updateProfile({ height: parseFloat(e.target.value) })}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20" 
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Weight (kg)</label>
                          <input 
                            type="number" 
                            value={profile?.weight || ""}
                            onChange={(e) => updateProfile({ weight: parseFloat(e.target.value) })}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20" 
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Goal</label>
                       <select 
                         value={profile?.goal || ""}
                         onChange={(e) => updateProfile({ goal: e.target.value })}
                         className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20"
                       >
                          <option value="Lose Fat">Lose Fat</option>
                          <option value="Muscle Gain">Muscle Gain</option>
                          <option value="Maintain">Maintain</option>
                          <option value="Athletic">Athletic Performance</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Activity Level</label>
                       <select 
                         value={profile?.activity_level || ""}
                         onChange={(e) => updateProfile({ activity_level: e.target.value })}
                         className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20"
                       >
                          <option value="Low">Sedentary (Low)</option>
                          <option value="Medium">Moderate (Active)</option>
                          <option value="High">Very Active (High)</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Food Preference</label>
                       <select 
                         value={profile?.food_preference || ""}
                         onChange={(e) => updateProfile({ food_preference: e.target.value })}
                         className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500/20"
                       >
                          <option value="Non-Vegetarian">Non-Vegetarian</option>
                          <option value="Vegetarian">Vegetarian</option>
                          <option value="Vegan">Vegan</option>
                          <option value="Keto">Keto</option>
                       </select>
                    </div>
                 </div>
              </div>

              {/* Daily Check-in Card */}
              <div className="bg-emerald-50/30 rounded-[40px] border border-emerald-100 p-8 shadow-sm">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="font-black text-slate-900 flex items-center gap-2">
                       <Activity size={18} className="text-emerald-500" /> Daily Check-in
                    </h3>
                    <div className="px-4 py-1 bg-white rounded-full text-[10px] font-black text-emerald-600 border border-emerald-100">TODAY</div>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Weight size={12}/> Weight (kg)</label>
                       <input 
                         type="number" 
                         value={todayLog?.weight || ""}
                         onChange={(e) => updateDailyLog({ weight: parseFloat(e.target.value) })}
                         className="w-full bg-white border-none rounded-2xl py-3 px-4 text-sm font-black text-slate-900" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Droplets size={12}/> Water Intake (L)</label>
                       <input 
                         type="number" 
                         step="0.1"
                         value={todayLog?.water_intake || ""}
                         onChange={(e) => updateDailyLog({ water_intake: parseFloat(e.target.value) })}
                         className="w-full bg-white border-none rounded-2xl py-3 px-4 text-sm font-black text-slate-900" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Clock size={12}/> Sleep (hours)</label>
                       <input 
                         type="number" 
                         value={todayLog?.sleep_hours || ""}
                         onChange={(e) => updateDailyLog({ sleep_hours: parseFloat(e.target.value) })}
                         className="w-full bg-white border-none rounded-2xl py-3 px-4 text-sm font-black text-slate-900" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Smile size={12}/> Mood</label>
                       <select 
                         value={todayLog?.mood || ""}
                         onChange={(e) => updateDailyLog({ mood: e.target.value })}
                         className="w-full bg-white border-none rounded-2xl py-3 px-4 text-sm font-black text-slate-900"
                       >
                          <option value="Happy">Happy 😊</option>
                          <option value="Energetic">Energetic ⚡</option>
                          <option value="Tired">Tired 😴</option>
                          <option value="Stressed">Stressed 😫</option>
                       </select>
                    </div>
                 </div>

                 <div className="mt-8 flex items-center justify-between p-4 bg-white rounded-3xl border border-emerald-100">
                    <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${todayLog?.workout_completed ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                          <Activity size={20} />
                       </div>
                       <div>
                          <p className="text-xs font-black text-slate-900">Workout Done?</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Mark your daily activity</p>
                       </div>
                    </div>
                    <button 
                      onClick={() => updateDailyLog({ workout_completed: !todayLog?.workout_completed })}
                      className={`w-14 h-8 rounded-full relative transition-colors duration-300 ${todayLog?.workout_completed ? 'bg-emerald-500' : 'bg-slate-200'}`}
                    >
                       <motion.div 
                         animate={{ x: todayLog?.workout_completed ? 26 : 4 }}
                         className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm"
                       />
                    </button>
                 </div>
              </div>

           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
