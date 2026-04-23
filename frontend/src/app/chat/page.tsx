"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm your AI Coach. How can I help you with your fitness journey today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/chat-ai", {
        message: userMessage
      });
      setMessages(prev => [...prev, { role: "assistant", content: response.data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I am currently offline." }]);
    }
    setLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm h-[calc(100vh-10rem)] flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-slate-900">AI Coach</h2>
          <p className="text-sm text-gray-500">Ask anything about fitness, diet or lifestyle</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            msg.role === "user" ? (
              <div key={idx} className="flex justify-end">
                <div className="bg-emerald-500 text-white rounded-[20px] rounded-tr-sm px-5 py-3 max-w-md shadow-sm text-sm">
                  {msg.content}
                </div>
              </div>
            ) : (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center shrink-0 border border-gray-200 text-lg shadow-sm">🤖</div>
                <div className="bg-slate-50 border border-gray-100 text-slate-700 rounded-[20px] rounded-tl-sm px-5 py-4 max-w-2xl shadow-sm text-sm leading-relaxed">
                  {msg.content}
                </div>
              </div>
            )
          ))}
          {loading && (
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center shrink-0 border border-gray-200 text-lg shadow-sm">🤖</div>
              <div className="bg-slate-50 border border-gray-100 text-slate-700 rounded-[20px] rounded-tl-sm px-5 py-4 max-w-2xl shadow-sm text-sm leading-relaxed">
                <span className="animate-pulse">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-6 border-t border-gray-100">
          <div className="relative max-w-4xl mx-auto flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..." 
              className="w-full bg-white border border-gray-200 rounded-full py-4 pl-6 pr-16 text-sm focus:outline-none focus:border-emerald-500 shadow-sm" 
            />
            <button 
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="absolute right-2 top-2 bottom-2 w-10 h-10 bg-emerald-500 rounded-full text-white flex items-center justify-center hover:bg-emerald-600 transition-colors shadow-sm disabled:opacity-50"
            >
              <Send size={16} className="-ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
