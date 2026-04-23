"use client";
import Link from 'next/link';
import { 
  Activity, Brain, Target, Flame, 
  ChevronDown, User, MessageSquare, 
  Sparkles, Zap, ArrowRight, Star,
  ShieldCheck, Globe, Trophy
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050810] text-white overflow-hidden font-inter selection:bg-emerald-500/30">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[150px]" />
         <div className="absolute bottom-[20%] right-[-5%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[150px]" />
         <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-cyan-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Top Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-10 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-6 transition-transform">
             <Activity className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight">SmartFit</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10 text-[11px] font-black uppercase tracking-widest text-slate-400">
          <Link href="/" className="text-white">Home</Link>
          <Link href="#features" className="hover:text-emerald-400 transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-emerald-400 transition-colors">Community</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/login" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Login</Link>
          <Link href="/login" className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all shadow-xl">
             Join Now
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-10 pt-20 pb-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-8"
           >
              <Sparkles size={14} className="text-emerald-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">AI-Powered Fitness Evolution</span>
           </motion.div>
           
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-6xl lg:text-8xl font-black leading-[1.1] mb-8 tracking-tighter"
           >
             Build Your <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Dream Body</span> <br />
             With AI Precision.
           </motion.h1>

           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-slate-400 text-lg mb-12 max-w-md leading-relaxed font-medium"
           >
             The world's most advanced AI fitness platform. Hyper-personalized workout splits, real-time nutrition tracking, and 24/7 expert coaching.
           </motion.p>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="flex flex-col sm:flex-row items-center gap-6"
           >
              <Link href="/login" className="w-full sm:w-auto px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl shadow-2xl shadow-emerald-500/40 transition-all flex items-center justify-center gap-3 group">
                 Start Transformation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-12 h-12 rounded-full border-4 border-[#050810] bg-slate-800" />
                 ))}
                 <div className="w-12 h-12 rounded-full border-4 border-[#050810] bg-emerald-500 flex items-center justify-center text-[10px] font-black">10K+</div>
              </div>
              <div className="text-left">
                 <p className="text-xs font-black text-white">Joined the community</p>
                 <div className="flex text-emerald-400 text-[10px]">★★★★★</div>
              </div>
           </motion.div>
        </div>

        {/* Hero Visual */}
        <div className="relative">
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ duration: 0.8 }}
             className="relative z-10 rounded-[60px] overflow-hidden border border-white/10 shadow-2xl"
           >
              <img 
                src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop" 
                alt="Fitness" 
                className="w-full aspect-[4/5] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-transparent" />
           </motion.div>
           
           {/* Floating Cards */}
           <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={{ repeat: Infinity, duration: 4 }}
             className="absolute -top-10 -right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[32px] shadow-2xl z-20"
           >
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white">
                    <Trophy size={24} />
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Achieved Today</p>
                    <p className="text-lg font-black text-white">New PB!</p>
                 </div>
              </div>
           </motion.div>

           <motion.div 
             animate={{ y: [0, 10, 0] }}
             transition={{ repeat: Infinity, duration: 5 }}
             className="absolute -bottom-10 -left-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[32px] shadow-2xl z-20"
           >
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-cyan-500 rounded-2xl flex items-center justify-center text-white">
                    <Zap size={24} />
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Active Burn</p>
                    <p className="text-lg font-black text-white">842 kcal</p>
                 </div>
              </div>
           </motion.div>
        </div>
      </main>

      {/* Stats / Proof */}
      <section className="relative z-10 max-w-7xl mx-auto px-10 pb-32">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Users", val: "15,000+" },
              { label: "AI Plans Created", val: "240K+" },
              { label: "Average Progress", val: "22.4%" },
              { label: "User Rating", val: "4.95/5" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 bg-white/5 rounded-[40px] border border-white/5">
                 <h4 className="text-3xl font-black mb-2">{stat.val}</h4>
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-10 pb-40">
         <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4">Master Your Health</h2>
            <p className="text-slate-400 font-medium">Four core pillars of the SmartFit experience</p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Brain />, title: "Neural Planner", desc: "Adaptive workout splits that evolve as you get stronger.", color: "text-emerald-400" },
              { icon: <Target />, title: "Precision Macros", desc: "Smart meal tracking with instant nutritional analysis.", color: "text-cyan-400" },
              { icon: <MessageSquare />, title: "Groq AI Coach", desc: "Real-time guidance from our advanced LLM engine.", color: "text-blue-400" },
              { icon: <ShieldCheck />, title: "Data Security", desc: "Your health data is encrypted and private, always.", color: "text-purple-400" },
            ].map((f, i) => (
              <div key={i} className="group bg-white/5 p-10 rounded-[48px] border border-white/5 hover:border-emerald-500/50 hover:bg-white/10 transition-all duration-500 text-center">
                 <div className={`w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center ${f.color} mb-8 mx-auto group-hover:scale-110 transition-transform`}>
                    {f.icon}
                 </div>
                 <h3 className="text-xl font-black mb-4">{f.title}</h3>
                 <p className="text-sm text-slate-400 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
         </div>
      </section>

    </div>
  );
}
