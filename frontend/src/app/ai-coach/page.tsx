"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/store/useStore";
import { 
  Send, Sparkles, Mic, Image as ImageIcon, 
  Plus, MoreHorizontal, Bot, User,
  Dumbbell, Utensils, Zap, TrendingUp,
  RotateCcw, ShieldCheck
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function AICoach() {
  const { profile, todayLog } = useStore();
  const [messages, setMessages] = useState<any>([
    { role: "assistant", content: `Hello ${profile?.full_name?.split(' ')[0] || "Athlete"} 👋. I reviewed your profile. You want ${profile?.goal || "to be fit"} and better fitness. Ready to guide you today.` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (customText?: string) => {
    const text = customText || input;
    if (!text.trim()) return;
    
    setMessages((prev: any) => [...prev, { role: "user", content: text }]);
    if (!customText) setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post("http://127.0.0.1:8000/chat-ai", { message: text }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages((prev: any) => [...prev, { role: "assistant", content: response.data.reply }]);
    } catch (error) {
      setMessages((prev: any) => [...prev, { role: "assistant", content: "I'm having trouble connecting. Please check your internet." }]);
    }
    setLoading(false);
  };

  const quickPrompts = [
    { label: "Today's workout", icon: <Dumbbell size={14} />, text: "What is my recommended workout for today based on my goal?" },
    { label: "Meal advice", icon: <Utensils size={14} />, text: "Give me a healthy meal suggestion according to my diet preference." },
    { label: "Motivation", icon: <Zap size={14} />, text: "I need some motivation to stick to my plan today!" },
    { label: "Progress review", icon: <TrendingUp size={14} />, text: "How is my progress looking based on my recent logs?" },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto h-[calc(100vh-10rem)] flex flex-col gap-6">
        
        {/* Chat Header */}
        <div className="bg-white/50 backdrop-blur-md rounded-[32px] p-6 border border-white/40 shadow-sm flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-emerald-500 shadow-lg shadow-slate-900/10">
                 <Bot size={26} />
              </div>
              <div>
                 <h2 className="text-sm font-black text-slate-900">SmartFit AI Coach</h2>
                 <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active & Ready</span>
                 </div>
              </div>
           </div>
           <div className="flex gap-2">
              <button className="w-10 h-10 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
                 <RotateCcw size={18} />
              </button>
              <button className="w-10 h-10 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
                 <MoreHorizontal size={18} />
              </button>
           </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 bg-white rounded-[40px] border border-gray-100 shadow-xl overflow-hidden flex flex-col relative">
           <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth no-scrollbar">
              {messages.map((msg: any, idx: number) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                   <div className={`flex gap-4 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${msg.role === "user" ? "bg-emerald-500 text-white border-emerald-400" : "bg-white text-slate-900 border-gray-100"}`}>
                         {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                      </div>
                      <div className={`px-6 py-4 rounded-[28px] text-sm leading-relaxed font-medium shadow-sm ${
                        msg.role === "user" 
                        ? "bg-slate-900 text-white rounded-tr-none" 
                        : "bg-slate-50 text-slate-700 rounded-tl-none border border-slate-100"
                      }`}>
                         {msg.content}
                      </div>
                   </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                   <div className="flex gap-4 max-w-[80%]">
                      <div className="w-8 h-8 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-slate-900">
                         <Bot size={16} />
                      </div>
                      <div className="bg-slate-50 border border-slate-100 px-6 py-4 rounded-[28px] rounded-tl-none">
                         <div className="flex gap-1.5">
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                         </div>
                      </div>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
           </div>

           {/* Quick Action Chips */}
           <div className="px-8 py-4 bg-slate-50/50 border-t border-slate-50 flex gap-2 overflow-x-auto no-scrollbar">
              {quickPrompts.map((action, i) => (
                <button 
                  key={i} 
                  onClick={() => sendMessage(action.text)}
                  className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-full text-[10px] font-black text-slate-600 hover:border-emerald-500 hover:text-emerald-500 transition-all shadow-sm whitespace-nowrap active:scale-95"
                >
                  {action.icon}
                  {action.label}
                </button>
              ))}
           </div>

           {/* Input Bar */}
           <div className="p-8 pt-4">
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                   <button className="p-2 text-slate-400 hover:text-emerald-500 transition-colors">
                      <Plus size={18} />
                   </button>
                </div>
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask your coach anything..." 
                  className="w-full bg-slate-50 border-2 border-transparent rounded-[24px] py-5 pl-14 pr-32 text-sm focus:outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold shadow-inner" 
                />
                <div className="absolute right-3 top-3 bottom-3 flex items-center gap-1">
                   <button className="w-10 h-10 text-slate-400 hover:bg-slate-100 rounded-xl transition-colors flex items-center justify-center">
                      <Mic size={18} />
                   </button>
                   <button 
                     onClick={() => sendMessage()}
                     disabled={loading || !input.trim()}
                     className="w-12 h-12 bg-emerald-500 rounded-2xl text-white flex items-center justify-center hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 active:scale-90"
                   >
                     <Send size={20} className="ml-1" />
                   </button>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-[9px] font-black text-slate-300 uppercase tracking-widest">
                 <ShieldCheck size={10} /> End-to-end encrypted AI conversation
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
