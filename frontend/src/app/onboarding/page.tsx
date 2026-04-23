"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, Activity, Target, Utensils, 
  Dumbbell, Globe, ChevronRight, ChevronLeft, 
  Sparkles, CheckCircle2, Rocket
} from "lucide-react";
import { useStore } from "@/store/useStore";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { updateProfile } = useStore();
  const [formData, setFormData] = useState({
    full_name: "",
    age: 25,
    gender: "Male",
    height: 175,
    weight: 75,
    target_weight: 70,
    goal: "Fat Loss",
    activity_level: "Moderate",
    food_preference: "Non-Veg",
    workout_preference: "Gym",
    country: "USA",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=athlete-m"
  });

  const avatars = [
    { id: 'ath-m', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=athlete-m', category: 'Athlete' },
    { id: 'ath-f', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=athlete-f', category: 'Athlete' },
    { id: 'ani-m', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=anime-m', category: 'Anime' },
    { id: 'ani-f', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=anime-f', category: 'Anime' },
  ];

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    await updateProfile(formData);
    router.push("/dashboard");
  };

  const steps = [
    { title: "Basics", icon: <User size={20} /> },
    { title: "Metrics", icon: <Activity size={20} /> },
    { title: "Goals", icon: <Target size={20} /> },
    { title: "Style", icon: <Utensils size={20} /> },
    { title: "Persona", icon: <Sparkles size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6 font-sora overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 px-4">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${step > i + 1 ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : step === i + 1 ? 'bg-white text-slate-900 shadow-xl' : 'bg-white/5 text-slate-500 border border-white/10'}`}>
                {step > i + 1 ? <CheckCircle2 size={18} /> : s.icon}
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${step >= i + 1 ? 'text-white' : 'text-slate-600'}`}>{s.title}</span>
            </div>
          ))}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 w-[80%] h-[2px] bg-white/5 -z-10">
            <motion.div 
              className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
              initial={{ width: "0%" }}
              animate={{ width: `${(step - 1) * 25}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-12 shadow-2xl"
          >
            {step === 1 && (
              <div className="space-y-8">
                <div className="text-center">
                   <h2 className="text-3xl font-black mb-2">Welcome to SmartFit</h2>
                   <p className="text-slate-400 font-medium">Let's get to know you better</p>
                </div>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.full_name}
                        onChange={e => setFormData({...formData, full_name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white placeholder:text-slate-700 focus:outline-none focus:border-emerald-500 transition-all font-bold"
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Age</label>
                         <input 
                           type="number" 
                           value={formData.age}
                           onChange={e => setFormData({...formData, age: e.target.value ? parseInt(e.target.value) : '' as any})}
                           className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold"
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Gender</label>
                         <select 
                           value={formData.gender}
                           onChange={e => setFormData({...formData, gender: e.target.value})}
                           className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold appearance-none cursor-pointer"
                         >
                            <option className="bg-slate-900">Male</option>
                            <option className="bg-slate-900">Female</option>
                            <option className="bg-slate-900">Other</option>
                         </select>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="text-center">
                   <h2 className="text-3xl font-black mb-2">Body Metrics</h2>
                   <p className="text-slate-400 font-medium">To calculate your BMI and daily targets</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Height (cm)</label>
                      <input 
                        type="number" 
                        value={formData.height}
                        onChange={e => setFormData({...formData, height: e.target.value ? parseFloat(e.target.value) : '' as any})}
                        className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Weight (kg)</label>
                      <input 
                        type="number" 
                        value={formData.weight}
                        onChange={e => setFormData({...formData, weight: e.target.value ? parseFloat(e.target.value) : '' as any})}
                        className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Target (kg)</label>
                      <input 
                        type="number" 
                        value={formData.target_weight}
                        onChange={e => setFormData({...formData, target_weight: e.target.value ? parseFloat(e.target.value) : '' as any})}
                        className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold"
                      />
                   </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div className="text-center">
                   <h2 className="text-3xl font-black mb-2">Fitness Goal</h2>
                   <p className="text-slate-400 font-medium">What are we aiming for?</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {['Fat Loss', 'Muscle Gain', 'Maintain', 'Athletic'].map(g => (
                     <button 
                       key={g}
                       onClick={() => setFormData({...formData, goal: g})}
                       className={`p-6 rounded-[32px] border transition-all text-left group ${formData.goal === g ? 'bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/20' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                     >
                        <h4 className="font-black text-lg mb-1">{g}</h4>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${formData.goal === g ? 'text-emerald-100' : 'text-slate-600'}`}>Select Plan</p>
                     </button>
                   ))}
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Activity Level</label>
                   <div className="flex flex-wrap gap-2">
                      {['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'].map(lv => (
                        <button 
                          key={lv}
                          onClick={() => setFormData({...formData, activity_level: lv})}
                          className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-tight transition-all ${formData.activity_level === lv ? 'bg-white text-slate-900' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                        >
                           {lv}
                        </button>
                      ))}
                   </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <div className="text-center">
                   <h2 className="text-3xl font-black mb-2">Lifestyle</h2>
                   <p className="text-slate-400 font-medium">Tailor your plans to your preferences</p>
                </div>
                <div className="space-y-6">
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Food Preference</label>
                         <select 
                           value={formData.food_preference}
                           onChange={e => setFormData({...formData, food_preference: e.target.value})}
                           className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold appearance-none bg-slate-900"
                         >
                            <option value="Veg">Vegetarian</option>
                            <option value="Non-Veg">Non-Vegetarian</option>
                            <option value="Vegan">Vegan</option>
                            <option value="Keto">Keto</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Workout</label>
                         <select 
                           value={formData.workout_preference}
                           onChange={e => setFormData({...formData, workout_preference: e.target.value})}
                           className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold appearance-none bg-slate-900"
                         >
                            <option value="Gym">Gym (Full Equipment)</option>
                            <option value="Home">Home (Bodyweight)</option>
                         </select>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Country</label>
                      <input 
                        type="text" 
                        value={formData.country}
                        onChange={e => setFormData({...formData, country: e.target.value})}
                        placeholder="USA"
                        className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-emerald-500 transition-all font-bold"
                      />
                   </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-8">
                <div className="text-center">
                   <h2 className="text-3xl font-black mb-2">Final Step</h2>
                   <p className="text-slate-400 font-medium">Choose your digital persona</p>
                </div>
                <div className="grid grid-cols-4 gap-4">
                   {avatars.map(av => (
                     <button 
                       key={av.id}
                       onClick={() => setFormData({...formData, avatar_url: av.url})}
                       className={`w-full aspect-square rounded-[32px] overflow-hidden border-4 transition-all ${formData.avatar_url === av.url ? 'border-emerald-500 scale-105 shadow-xl shadow-emerald-500/20' : 'border-transparent opacity-50 grayscale hover:opacity-100'}`}
                     >
                        <img src={av.url} alt={av.category} className="w-full h-full object-cover" />
                     </button>
                   ))}
                </div>
                <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-[32px] text-center">
                   <Rocket className="text-emerald-500 mx-auto mb-3" size={32} />
                   <p className="text-xs font-black text-white uppercase tracking-widest mb-1">Ready for Lift Off!</p>
                   <p className="text-[10px] font-bold text-slate-500">Your personalized AI dashboard is being prepared.</p>
                </div>
              </div>
            )}

            <div className="mt-12 flex items-center justify-between">
               {step > 1 ? (
                 <button 
                   onClick={handleBack}
                   className="flex items-center gap-2 px-8 py-4 bg-white/5 text-slate-400 rounded-[20px] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                 >
                    <ChevronLeft size={16} /> Back
                 </button>
               ) : <div />}
               
               {step < 5 ? (
                 <button 
                   onClick={handleNext}
                   disabled={step === 1 && !formData.full_name}
                   className="flex items-center gap-2 px-10 py-5 bg-emerald-500 text-white rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 disabled:opacity-30"
                 >
                    Next Step <ChevronRight size={18} />
                 </button>
               ) : (
                 <button 
                   onClick={handleSubmit}
                   className="flex items-center gap-3 px-12 py-5 bg-gradient-to-tr from-emerald-500 to-emerald-400 text-white rounded-[24px] font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-emerald-500/30"
                 >
                    Complete Registration <Rocket size={18} />
                 </button>
               )}
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-12 text-center text-[10px] font-black text-slate-700 uppercase tracking-[0.3em]">SmartFit AI • Premium Onboarding Experience</p>
      </div>
    </div>
  );
}
