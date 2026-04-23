"use client";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, Dumbbell, Utensils, MessageSquare, 
  TrendingUp, Flame, Users, User, Settings, LogOut, Activity,
  Sparkles, Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { streak } = useStore();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { name: 'AI Analyzer', icon: <Sparkles size={20} />, path: '/analyzer' },
    { name: 'Workout Plan', icon: <Dumbbell size={20} />, path: '/workout-plan' },
    { name: 'Diet Plan', icon: <Utensils size={20} />, path: '/diet-plan' },
    { name: 'AI Coach', icon: <MessageSquare size={20} />, path: '/ai-coach' },
    { name: 'Progress', icon: <TrendingUp size={20} />, path: '/progress' },
    { name: 'Streaks', icon: <Flame size={20} />, path: '/streaks', badge: streak },
    { name: 'Community', icon: <Users size={20} />, path: '/community' },
    { name: 'Profile', icon: <User size={20} />, path: '/profile' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-6 top-6 bottom-6 w-64 bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-[32px] z-50 flex flex-col overflow-hidden"
    >
      {/* Brand */}
      <div className="p-8 pb-4">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:rotate-6 transition-transform">
            <Activity className="text-white" size={26} />
          </div>
          <div>
            <span className="text-xl font-black text-slate-900 block leading-tight">SmartFit</span>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">AI Platform</span>
          </div>
        </Link>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path}
              href={item.path}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 group ${
                isActive 
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/20' 
                : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-500'} transition-colors`}>
                  {item.icon}
                </div>
                <span className="font-bold text-sm">{item.name}</span>
              </div>
              {item.badge && item.badge > 0 && (
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${isActive ? 'bg-white text-emerald-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade to Premium Card */}
      <div className="p-6 mt-auto">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 mb-6 shadow-xl relative overflow-hidden group">
           <div className="relative z-10">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                 <Zap size={20} />
              </div>
              <h4 className="text-sm font-black text-white mb-1">Go Premium</h4>
              <p className="text-[10px] font-bold text-slate-400 mb-4">Unlock advanced AI analysis and unlimited plans.</p>
              <button className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Upgrade Now</button>
           </div>
           <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-500/10 blur-2xl rounded-full" />
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all group"
        >
          <LogOut size={18} />
          <span className="font-bold text-sm">Logout</span>
        </button>
      </div>
    </motion.aside>
  );
}
