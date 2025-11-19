import React from 'react';
import { Briefcase } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-8 flex justify-between items-center bg-white/80 backdrop-blur-sm fixed top-0 left-0 z-50 border-b border-slate-200">
      <div className="flex items-center space-x-2">
        <div className="bg-slate-900 p-2 rounded-lg">
          <Briefcase className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-slate-900">InterviewFlow</span>
      </div>
      <nav>
        <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Prepare with AI</a>
      </nav>
    </header>
  );
};
