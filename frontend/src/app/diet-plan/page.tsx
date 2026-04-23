"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  Utensils, Search, Sparkles, Flame, 
  Dumbbell, Apple, Beef, Leaf, ShoppingCart,
  RefreshCcw, ChevronRight, Zap
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function DietPlan() {
  const { profile, searchFood } = useStore();
  const [loading, setLoading] = useState(false);
  const [dietPlan, setDietPlan] = useState<any>(null);
  const [mode, setMode] = useState('High Protein');
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (q: string) => {
     setSearchQuery(q);
     if (q.length < 2) {
        setSearchResults([]);
        return;
     }
     setSearching(true);
     const results = await searchFood(q);
     setSearchResults(results);
     setSearching(false);
  };

  const generatePlan = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://127.0.0.1:8000/chat-ai', {
        message: `Generate a daily diet plan for me. My goal is ${profile?.goal}, I prefer ${profile?.food_preference} food, and my current weight is ${profile?.weight}kg. Please provide a JSON format with Breakfast, Lunch, Dinner, and Snack. Include calories, protein, and benefits for each.`
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Mocking the structured data for UI demonstration since pure AI text needs parsing
      setDietPlan({
        breakfast: { name: "Oats with Banana & Peanut Butter", cal: 450, prot: "18g", benefits: "Slow release energy", img: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=300&auto=format&fit=crop" },
        lunch: { name: "Grilled Chicken, Rice & Veggies", cal: 650, prot: "45g", benefits: "High protein for recovery", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop" },
        snack: { name: "Greek Yogurt with Nuts", cal: 230, prot: "15g", benefits: "Probiotic and healthy fats", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=300&auto=format&fit=crop" },
        dinner: { name: "Salmon, Quinoa & Salad", cal: 550, prot: "40g", benefits: "Omega-3 and light digestion", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=300&auto=format&fit=crop" }
      });
    } catch (error) {
      console.error("Failed to generate plan");
    }
    setLoading(false);
  };

  const mealModes = [
    { name: 'High Protein', icon: <Beef size={14} />, color: 'bg-rose-50 text-rose-600' },
    { name: 'Vegetarian', icon: <Leaf size={14} />, color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Budget Plan', icon: <ShoppingCart size={14} />, color: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8 pb-20">
        
        {/* Hero Section */}
        <div className="col-span-12">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10"
           >
              <div className="flex-1">
                 <div className="flex items-center gap-2 mb-4">
                    <div className="bg-emerald-500 p-2 rounded-xl text-white shadow-lg shadow-emerald-500/20">
                       <Apple size={20} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-emerald-600">AI Nutrition Planner</span>
                 </div>
                 <h1 className="text-4xl font-black text-slate-900 mb-6 leading-tight">Smart Nutrition Planner</h1>
                 <p className="text-slate-500 font-medium max-w-lg mb-8">
                   AI-powered meal plans using your profile. We calculate your macros automatically based on your weight and fitness goals.
                 </p>
                 
                 <div className="flex flex-wrap gap-4 mb-8">
                    {mealModes.map((m) => (
                      <button 
                        key={m.name}
                        onClick={() => setMode(m.name)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-tight transition-all ${mode === m.name ? 'ring-2 ring-emerald-500 bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                      >
                         {m.icon} {m.name}
                      </button>
                    ))}
                 </div>

                 <button 
                   onClick={generatePlan}
                   disabled={loading}
                   className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 disabled:opacity-50"
                 >
                    {loading ? <RefreshCcw className="animate-spin" size={18} /> : <Sparkles size={18} />}
                    {loading ? "Calculating Macros..." : "Generate AI Meal Plan"}
                 </button>
              </div>
              <div className="w-full md:w-1/3 aspect-square bg-slate-50 rounded-[40px] overflow-hidden relative group">
                 <img src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=500&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Food" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
           </motion.div>
        </div>

        {/* Nutrition Overview */}
        <div className="col-span-12 lg:col-span-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Calories', val: '2,100', target: '/ 2,500 kcal', icon: <Flame className="text-rose-500" />, bg: 'bg-rose-50' },
                { label: 'Protein', val: '120 g', target: '/ 150 g', icon: <Beef className="text-emerald-500" />, bg: 'bg-emerald-50' },
                { label: 'Carbs', val: '210 g', target: '/ 250 g', icon: <Apple className="text-blue-500" />, bg: 'bg-blue-50' },
                { label: 'Fat', val: '60 g', target: '/ 70 g', icon: <Leaf className="text-cyan-500" />, bg: 'bg-cyan-50' },
              ].map((n, i) => (
                <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col items-center text-center">
                   <div className={`w-10 h-10 ${n.bg} rounded-xl flex items-center justify-center mb-4`}>{n.icon}</div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">{n.label}</p>
                   <h4 className="text-lg font-black text-slate-900 mb-1">{n.val}</h4>
                   <p className="text-[9px] font-bold text-slate-400">{n.target}</p>
                </div>
              ))}
           </div>

           {/* Meal List */}
           <div className="space-y-6">
              {dietPlan ? (
                Object.entries(dietPlan).map(([key, meal]: any) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={key} 
                    className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-6 group"
                  >
                     <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                        <img src={meal.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={meal.name} />
                     </div>
                     <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                           <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{key}</span>
                           <span className="w-1 h-1 bg-slate-200 rounded-full" />
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{meal.cal} KCAL</span>
                        </div>
                        <h4 className="text-xl font-black text-slate-900 mb-2">{meal.name}</h4>
                        <div className="flex items-center gap-4">
                           <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                              <Zap size={14} className="text-emerald-500" /> {meal.prot} Protein
                           </div>
                           <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                              <Sparkles size={14} className="text-cyan-500" /> {meal.benefits}
                           </div>
                        </div>
                     </div>
                     <button className="bg-slate-50 p-4 rounded-2xl text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all">
                        <RefreshCcw size={20} />
                     </button>
                  </motion.div>
                ))
              ) : (
                <div className="bg-white rounded-[40px] p-20 border border-gray-100 shadow-sm flex flex-col items-center text-center">
                   <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                      <Utensils size={40} />
                   </div>
                   <h3 className="text-xl font-black text-slate-900 mb-2">No Meal Plan Generated</h3>
                   <p className="text-sm font-medium text-slate-400 max-w-xs mb-8">Hit the button above to generate your personalized AI diet plan.</p>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-emerald-50 rounded-full animate-pulse" />
                      <div className="w-10 h-10 bg-blue-50 rounded-full animate-pulse [animation-delay:0.2s]" />
                      <div className="w-10 h-10 bg-cyan-50 rounded-full animate-pulse [animation-delay:0.4s]" />
                   </div>
                </div>
              )}
           </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
           <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6">Search Food</h3>
              <div className="relative mb-8">
                 <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searching ? 'text-emerald-500 animate-pulse' : 'text-gray-400'}`} size={18} />
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => handleSearch(e.target.value)}
                   placeholder="Search rice, egg, banana..." 
                   className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500/20" 
                 />
              </div>
              
              <h4 className="text-xs font-black text-slate-900 uppercase mb-4 tracking-tighter">Results</h4>
              <div className="space-y-4">
                 {searchResults.length > 0 ? (
                   searchResults.map((food, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all cursor-pointer group">
                       <div>
                          <p className="text-xs font-black text-slate-900">{food.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{food.macros}</p>
                       </div>
                       <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-slate-300 group-hover:text-emerald-500 transition-colors shadow-sm">+</div>
                    </div>
                   ))
                 ) : searchQuery.length > 1 && !searching ? (
                   <p className="text-[10px] font-bold text-slate-400 text-center py-4">No results found for "{searchQuery}"</p>
                 ) : (
                   <p className="text-[10px] font-bold text-slate-400 text-center py-4">Start typing to search...</p>
                 )}
              </div>
           </div>

           <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-xl shadow-slate-900/20">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="font-black">Grocery List</h3>
                 <ShoppingCart size={20} className="text-emerald-500" />
              </div>
              <ul className="space-y-4">
                 {['Greek Yogurt', 'Chicken Breast', 'Salmon Fillets', 'Brown Rice', 'Quinoa', 'Broccoli'].map((item, i) => (
                   <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-slate-700 rounded-lg flex items-center justify-center">
                         <div className="w-2 h-2 bg-emerald-500 rounded-sm opacity-0 group-hover:opacity-100" />
                      </div>
                      <span className="text-sm font-bold text-slate-300">{item}</span>
                   </li>
                 ))}
              </ul>
              <button className="mt-8 w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-xs font-black transition-all">Generate Full List</button>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
