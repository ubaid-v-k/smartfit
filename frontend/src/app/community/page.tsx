"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Users, MessageSquare, Heart, Share2, 
  Search, Plus, Award, Flame, Zap,
  TrendingUp, Activity, Sparkles
} from "lucide-react";
import { motion } from "framer-motion";

export default function Community() {
  const posts = [
    { 
      user: "Alex Rivera", 
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex", 
      content: "Just finished the 30-day HIIT challenge! Feeling stronger than ever. Thanks to the AI Coach for the push! 🔥",
      likes: 24, 
      comments: 5, 
      time: "2h ago",
      tags: ["Fitness", "Challenge"]
    },
    { 
      user: "Sarah Chen", 
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah", 
      content: "Does anyone have a good vegan high-protein breakfast recipe? My current one is getting a bit boring.",
      likes: 12, 
      comments: 18, 
      time: "4h ago",
      tags: ["Diet", "Vegan"]
    },
    { 
      user: "Mike Johnson", 
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike", 
      content: "New Personal Best on Bench Press today! 100kg for 5 reps. Let's goooo!",
      likes: 56, 
      comments: 12, 
      time: "6h ago",
      tags: ["Workout", "PB"]
    },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8 pb-20">
        
        {/* Community Header */}
        <div className="col-span-12">
           <div className="flex justify-between items-end mb-10">
              <div>
                 <h1 className="text-3xl font-black text-slate-900 mb-2">Community Feed</h1>
                 <p className="text-sm font-medium text-slate-400">Connect, share, and grow with fellow fitness enthusiasts</p>
              </div>
              <button className="bg-emerald-500 text-white px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all">
                 <Plus size={18} />
                 Create Post
              </button>
           </div>
        </div>

        {/* Sidebar Left: Groups & Trends */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
           <div className="bg-white rounded-[32px] border border-gray-100 p-6 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2 text-sm uppercase tracking-tighter">
                 <Zap size={16} className="text-emerald-500" /> Trending Topics
              </h3>
              <div className="space-y-2">
                 {['#WeightLoss', '#MuscleGain', '#HealthyEating', '#GymMotivation', '#HIITChallenge'].map((tag) => (
                   <button key={tag} className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 hover:text-emerald-500 transition-all flex justify-between items-center group">
                      <span>{tag}</span>
                      <span className="text-[10px] font-black opacity-0 group-hover:opacity-100">🔥</span>
                   </button>
                 ))}
              </div>
           </div>

           <div className="bg-white rounded-[32px] border border-gray-100 p-6 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2 text-sm uppercase tracking-tighter">
                 <Award size={16} className="text-orange-500" /> Top Contributors
              </h3>
              <div className="space-y-4">
                 {[
                   { name: 'David G.', points: '12,450', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david' },
                   { name: 'Elena R.', points: '10,230', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elena' },
                   { name: 'Chris W.', points: '9,800', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chris' },
                 ].map((user, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <img src={user.img} className="w-10 h-10 rounded-xl border border-gray-100" alt={user.name} />
                      <div>
                         <p className="text-xs font-black text-slate-900">{user.name}</p>
                         <p className="text-[10px] font-bold text-emerald-500">{user.points} pts</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Main Feed */}
        <div className="col-span-12 lg:col-span-6 space-y-8">
           <div className="bg-white rounded-[32px] border border-gray-100 p-4 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                 <Users size={20} className="text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder="Share your progress or ask a question..." 
                className="flex-1 bg-slate-50 border-none rounded-2xl py-3 px-4 text-xs font-bold focus:ring-0"
              />
              <button className="w-10 h-10 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
                 <Share2 size={18} />
              </button>
           </div>

           {posts.map((post, i) => (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               key={i} 
               className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm group hover:shadow-xl transition-all duration-500"
             >
                <div className="flex items-center justify-between mb-6">
                   <div className="flex items-center gap-4">
                      <img src={post.avatar} className="w-12 h-12 rounded-2xl border border-gray-100" alt={post.user} />
                      <div>
                         <h4 className="font-black text-slate-900 text-sm">{post.user}</h4>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.time}</p>
                      </div>
                   </div>
                   <button className="text-slate-300 hover:text-slate-900 transition-colors">
                      <MoreHorizontal size={20} />
                   </button>
                </div>

                <p className="text-slate-600 font-medium leading-relaxed mb-6">
                   {post.content}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                   {post.tags.map(tag => (
                     <span key={tag} className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                        #{tag}
                     </span>
                   ))}
                </div>

                <div className="flex items-center gap-6 pt-6 border-t border-slate-50">
                   <button className="flex items-center gap-2 text-slate-400 hover:text-rose-500 transition-colors group">
                      <Heart size={18} className="group-hover:fill-rose-500 transition-all" />
                      <span className="text-xs font-black">{post.likes}</span>
                   </button>
                   <button className="flex items-center gap-2 text-slate-400 hover:text-blue-500 transition-colors">
                      <MessageSquare size={18} />
                      <span className="text-xs font-black">{post.comments}</span>
                   </button>
                   <button className="flex items-center gap-2 text-slate-400 hover:text-emerald-500 transition-colors ml-auto">
                      <Share2 size={18} />
                      <span className="text-xs font-black">Share</span>
                   </button>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Sidebar Right: Events & Suggestions */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
           <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-[40px] p-8 text-white shadow-xl shadow-emerald-500/20">
              <div className="flex items-center gap-2 mb-4">
                 <Sparkles size={20} />
                 <span className="text-xs font-black uppercase tracking-widest">Community Event</span>
              </div>
              <h3 className="text-xl font-black mb-4">Summer Shred 2024</h3>
              <p className="text-xs font-bold text-white/80 mb-8">Join 1,240 others in our biggest challenge of the year. Starts in 3 days!</p>
              <button className="w-full py-4 bg-white text-emerald-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">Register Now</button>
           </div>

           <div className="bg-white rounded-[32px] border border-gray-100 p-6 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2 text-sm uppercase tracking-tighter">
                 <Users size={16} className="text-blue-500" /> People You May Know
              </h3>
              <div className="space-y-6">
                 {[
                   { name: 'Robert Fox', bio: 'Marathon Runner', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=robert' },
                   { name: 'Jane Cooper', bio: 'Yoga Instructor', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane' },
                 ].map((user, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <img src={user.img} className="w-10 h-10 rounded-xl border border-gray-100" alt={user.name} />
                      <div className="flex-1">
                         <p className="text-xs font-black text-slate-900">{user.name}</p>
                         <p className="text-[10px] font-bold text-slate-400 uppercase">{user.bio}</p>
                      </div>
                      <button className="w-8 h-8 bg-slate-50 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg flex items-center justify-center transition-all">
                         <Plus size={16} />
                      </button>
                   </div>
                 ))}
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

function MoreHorizontal({ size }: { size: number }) {
  return <Users size={size} />; // Placeholder
}
