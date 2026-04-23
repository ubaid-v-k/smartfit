"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, Mail, Loader2, ArrowRight } from "lucide-react";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/auth/simple-login", { email });
      localStorage.setItem('token', res.data.access_token);
      
      if (res.data.is_new_user) {
        router.push("/onboarding");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch (e: any) {
      setError(e.response?.data?.detail || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[40px] shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 bg-gradient-to-tr from-emerald-500 to-emerald-400 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/20 mb-8 transform hover:scale-105 transition-transform">
              <Activity className="text-white" size={40} />
            </div>
            <h1 className="text-4xl font-black text-white mb-3 tracking-tight">SmartFit</h1>
            <p className="text-gray-400 text-center font-medium">Fast AI-Powered Fitness Access</p>
          </div>

          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-xs font-bold mb-8 text-center uppercase tracking-widest">{error}</div>}

          <div className="space-y-8">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 pl-14 pr-6 text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium"
                />
              </div>
            </div>
            <button
              onClick={handleLogin}
              disabled={loading || !email}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-black py-5 rounded-[24px] transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3 group"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <>Enter SmartFit <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </div>

          <p className="mt-8 text-center text-[10px] font-bold text-gray-600 uppercase tracking-widest">No password or OTP required for this demo</p>
        </div>
      </div>
    </div>
  );
}
