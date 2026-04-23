"use client";
import Sidebar from "./Sidebar";
import * as NextNavigation from "next/navigation";
import { Bell, Search, ChevronDown, User, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { profile, fetchDashboard, loading } = useStore();
  const router = NextNavigation.useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
    fetchDashboard();
  }, []);

  return (
    <div className="flex bg-[#f8fafc] min-h-screen font-sora">
      <Sidebar />
      
      <div className="ml-80 flex-1 flex flex-col p-6 pr-10">
        {/* Top Header */}
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="h-20 bg-white/50 backdrop-blur-md border border-white/40 rounded-[28px] flex items-center justify-between px-8 mb-8 sticky top-6 z-40 shadow-sm"
        >
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
                <Sparkles size={14} className="text-emerald-600" />
                <span className="text-xs font-bold text-emerald-600">AI Assistant Online</span>
             </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-72 group hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-slate-50 border-none rounded-2xl py-2 pl-11 pr-4 text-xs focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
              />
            </div>

            <button className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors border border-gray-50">
              <Bell size={18} className="text-gray-500" />
              <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-6 w-px bg-gray-200" />

            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900 leading-none mb-1">{profile?.full_name || "Member"}</p>
                <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Level 1 Athlete</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform overflow-hidden">
                 {profile?.avatar_url ? (
                   <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                 ) : (
                   <User size={20} />
                 )}
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
        </motion.header>

        <main className="flex-1">
          <AnimatePresence mode="wait">
             <motion.div
               key="dashboard-content"
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -20, opacity: 0 }}
               transition={{ duration: 0.3 }}
             >
               {children}
             </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
