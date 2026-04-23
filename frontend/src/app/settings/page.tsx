"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Settings, Bell, Shield, Globe, 
  CreditCard, Smartphone, HelpCircle,
  LogOut, ChevronRight, User, Lock,
  Sparkles, Zap
} from "lucide-react";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const sections = [
    {
      title: "Account",
      items: [
        { label: "Profile Information", icon: <User size={18} />, desc: "Name, email, and avatar" },
        { label: "Password & Security", icon: <Lock size={18} />, desc: "Change password and 2FA" },
        { label: "Connected Apps", icon: <Smartphone size={18} />, desc: "Apple Health, Google Fit" },
      ]
    },
    {
      title: "Preferences",
      items: [
        { label: "Notifications", icon: <Bell size={18} />, desc: "Workout and meal reminders" },
        { label: "Language & Region", icon: <Globe size={18} />, desc: "English (US), Metric units" },
        { label: "AI Personalization", icon: <Sparkles size={18} />, desc: "Coach strictness and style" },
      ]
    },
    {
      title: "Billing",
      items: [
        { label: "Subscription Plan", icon: <Zap size={18} />, desc: "Premium Pro Plan", badge: "Active" },
        { label: "Payment Methods", icon: <CreditCard size={18} />, desc: "Visa ending in 4242" },
      ]
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto pb-20">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
           <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">Settings</h1>
              <p className="text-sm font-medium text-slate-400">Configure your account and app preferences</p>
           </div>
        </div>

        <div className="space-y-12">
           {sections.map((section, idx) => (
             <div key={idx}>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 ml-2">{section.title}</h3>
                <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
                   {section.items.map((item, i) => (
                     <button 
                       key={i} 
                       className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all border-b border-slate-50 last:border-none group"
                     >
                        <div className="flex items-center gap-6">
                           <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all">
                              {item.icon}
                           </div>
                           <div className="text-left">
                              <p className="text-sm font-black text-slate-900 flex items-center gap-2">
                                 {item.label}
                                 {item.badge && <span className="text-[9px] font-black bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase">{item.badge}</span>}
                              </p>
                              <p className="text-[11px] font-medium text-slate-400">{item.desc}</p>
                           </div>
                        </div>
                        <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                     </button>
                   ))}
                </div>
             </div>
           ))}

           <div className="pt-8">
              <button className="w-full p-6 bg-rose-50 text-rose-600 rounded-[32px] border border-rose-100 font-black text-sm flex items-center justify-center gap-3 hover:bg-rose-100 transition-all">
                 <LogOut size={20} />
                 Sign Out of All Devices
              </button>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
