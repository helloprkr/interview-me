import React from 'react';
import { Briefcase, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="w-full h-20 flex justify-between items-center fixed top-0 left-0 z-50 border-b transition-all duration-500 px-6 md:px-12 backdrop-blur-xl border-slate-200/50 bg-white/80 dark:border-white/5 dark:bg-[#020617]/80">
      <div className="flex items-center space-x-3 group cursor-pointer">
        <div className="p-2.5 rounded-xl transition-all duration-300 bg-slate-100 border border-slate-200 dark:bg-white/5 dark:border-white/10 group-hover:scale-105">
          <Briefcase className="w-5 h-5 text-slate-900 dark:text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">InterviewFlow</span>
      </div>
      <div className="flex items-center space-x-8">
        <nav className="hidden md:block">
          <a href="#" className="text-sm font-medium transition-colors text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Prepare with AI</a>
        </nav>
        <div className="h-6 w-px bg-slate-200 dark:bg-white/10 hidden md:block"></div>
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-full transition-all duration-300 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
};