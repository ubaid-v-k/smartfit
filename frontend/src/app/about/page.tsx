"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { Settings, FlaskConical, Heart } from "lucide-react";

export default function About() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-12 items-center bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="col-span-12 md:col-span-5 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">About SmartFit</h1>
            <p className="text-gray-500 leading-relaxed text-sm">
              SmartFit is your personal AI fitness companion. We use advanced technology to create personalized workout, diet and wellness plans for everyone.
            </p>
          </div>
          
          <div className="flex gap-8 border-t border-gray-100 pt-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-slate-700 shadow-sm">
                <Settings size={20} />
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-900 text-sm mb-1">AI Powered</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Smart algorithms</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-slate-700 shadow-sm">
                <FlaskConical size={20} />
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-900 text-sm mb-1">Science Based</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Backed by research</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-slate-700 shadow-sm">
                <Heart size={20} />
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-900 text-sm mb-1">User Focused</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Made for you</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-span-12 md:col-span-7 relative h-full min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop&q=80" alt="Team" className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-sm" />
        </div>
      </div>
    </DashboardLayout>
  );
}
