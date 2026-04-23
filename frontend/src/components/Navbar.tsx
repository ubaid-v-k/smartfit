"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Activity, Menu, X, Globe, Moon, Sun, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState("English");

  useEffect(() => {
    // Check local storage or system preference on mount
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const languages = ["English", "Malayalam", "German", "Spanish"];

  const links = [
    { name: "Home", path: "/" },
    { name: "Analyzer", path: "/analyzer" },
    { name: "AI Coach", path: "/chat" },
    { name: "Streak", path: "/streak" },
    { name: "Progress", path: "/progress" },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-200 dark:border-gray-800 glass-card bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <Activity className="h-8 w-8 text-primary" />
          <span className="self-center text-2xl font-bold whitespace-nowrap text-slate-900 dark:text-white">FitNova AI</span>
        </Link>
        <div className="flex md:order-2 space-x-2 md:space-x-3 rtl:space-x-reverse items-center">
          <button onClick={toggleTheme} className="p-2 text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)} className="text-gray-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white px-2 py-2 flex items-center gap-1 font-medium text-sm rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Globe className="w-4 h-4" /> <span className="hidden sm:inline">{lang}</span> <ChevronDown className="w-3 h-3" />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                {languages.map((l) => (
                  <button key={l} onClick={() => { setLang(l); setLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button type="button" className="text-white bg-gradient-to-r from-primary to-secondary hover:from-emerald-400 hover:to-blue-400 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center transition-all duration-300">Get Started</button>
          <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 dark:text-gray-400 rounded-lg md:hidden hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-200 dark:border-gray-800 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 bg-white dark:bg-slate-800 md:bg-transparent dark:md:bg-transparent">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.path} className="block py-2 px-3 text-slate-700 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-700 md:hover:bg-transparent md:hover:text-primary md:dark:hover:text-primary md:p-0 transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
