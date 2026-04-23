"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-12 bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="col-span-12 md:col-span-4 space-y-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Get in Touch</h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              We'd love to hear from you. Send us a message and we'll respond soon.
            </p>
          </div>
          
          <div className="space-y-6 border-t border-gray-100 pt-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100">
                <Mail size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email</p>
                <p className="font-semibold text-slate-900 text-sm">support@smartfit.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100">
                <Phone size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                <p className="font-semibold text-slate-900 text-sm">+1 234 567 890</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100">
                <MapPin size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Location</p>
                <p className="font-semibold text-slate-900 text-sm">San Francisco, CA, USA</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-8">
          <div className="col-span-2 md:col-span-1 space-y-4">
            <input type="text" placeholder="Your Name" className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all bg-gray-50/50" />
            <input type="email" placeholder="Your Email" className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all bg-gray-50/50" />
            <input type="text" placeholder="Subject" className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all bg-gray-50/50" />
            <textarea placeholder="Message" rows={5} className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all bg-gray-50/50 resize-none"></textarea>
            <button className="w-[160px] bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm">
              Send Message
            </button>
          </div>
          <div className="col-span-2 md:col-span-1 relative h-full min-h-[300px]">
             <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&h=1200&fit=crop&q=80" alt="Runner" className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-sm" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
