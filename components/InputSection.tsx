import React, { useState } from 'react';
import { Upload, CheckCircle, Linkedin, Link as LinkIcon } from 'lucide-react';
import { ResumeData, JobData } from '../types';

interface InputSectionProps {
  onSubmit: (resume: ResumeData, job: JobData) => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading }) => {
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [inputMode, setInputMode] = useState<'upload' | 'text'>('upload');
  
  const [jobRole, setJobRole] = useState('');
  const [company, setCompany] = useState('');
  const [jobDesc, setJobDesc] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setResume({
          fileName: file.name,
          mimeType: file.type,
          fileData: base64String
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStart = () => {
    if ((!resume && !resumeText) || !jobRole || !company) return;
    
    const finalResume: ResumeData = resume || { text: resumeText };
    
    // Check if job description looks like a URL
    const isJobUrl = jobDesc.trim().toLowerCase().startsWith('http');
    
    const jobData: JobData = {
      role: jobRole,
      company: company,
      description: isJobUrl ? undefined : jobDesc,
      url: isJobUrl ? jobDesc : undefined
    };
    
    onSubmit(finalResume, jobData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-6 mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-900 dark:text-white transition-colors duration-300">
          Master Your Next Interview
        </h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto font-light leading-relaxed text-slate-600 dark:text-slate-400 transition-colors duration-300">
          Upload your resume and tell us about the role. Our AI will rigorously test your skills and rewrite your resume to match.
        </p>
      </div>

      {/* Resume Section */}
      <div className="backdrop-blur-2xl p-1 rounded-3xl shadow-2xl transition-all duration-300 bg-gradient-to-b from-white/80 to-white/40 dark:from-slate-900/70 dark:to-slate-900/30 border border-white/20 dark:border-white/10">
        <div className="bg-white/50 dark:bg-[#0B0F17]/60 rounded-[22px] p-8 md:p-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-white/5 pb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white transition-colors">1. Your Background</h2>
            <div className="flex space-x-1 p-1 rounded-xl self-start md:self-auto border transition-colors duration-300 bg-slate-100 border-slate-200 dark:bg-slate-950 dark:border-white/5">
                <button
                onClick={() => setInputMode('upload')}
                className={`px-5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    inputMode === 'upload' 
                    ? 'bg-white shadow-sm text-slate-900 dark:bg-slate-800 dark:text-white dark:shadow-[0_0_15px_rgba(0,0,0,0.5)]' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                >
                Upload PDF
                </button>
                <button
                onClick={() => setInputMode('text')}
                className={`px-5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    inputMode === 'text' 
                    ? 'bg-white shadow-sm text-slate-900 dark:bg-slate-800 dark:text-white dark:shadow-[0_0_15px_rgba(0,0,0,0.5)]' 
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
                >
                LinkedIn / Text
                </button>
            </div>
            </div>

            {inputMode === 'upload' ? (
            <div className="relative group">
                <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center transition-all duration-300 ${
                resume 
                    ? 'border-emerald-500/30 bg-emerald-50/30 dark:bg-emerald-900/10' 
                    : 'border-slate-300 group-hover:border-slate-400 bg-slate-50/50 dark:border-white/10 dark:group-hover:border-white/20 dark:bg-white/5'
                }`}>
                {resume ? (
                    <>
                    <CheckCircle className="w-12 h-12 text-emerald-500 dark:text-emerald-400 mb-4 drop-shadow-lg" />
                    <p className="text-lg font-medium text-slate-900 dark:text-white">{resume.fileName}</p>
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">Ready to analyze</p>
                    </>
                ) : (
                    <>
                    <Upload className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-4 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                    <p className="text-lg font-medium text-slate-700 dark:text-slate-300">Drop your resume PDF here</p>
                    <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">or click to browse</p>
                    </>
                )}
                </div>
            </div>
            ) : (
            <div className="space-y-3">
                <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your LinkedIn Profile URL, or copy and paste your full resume/experience text here..."
                className="w-full h-48 p-5 rounded-2xl outline-none resize-none text-base transition-all duration-300 bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500/30 dark:bg-black/30 dark:border-white/10 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-white/10 dark:focus:border-white/20"
                />
                <div className="flex items-center gap-2 text-sm text-slate-500 pl-1">
                <Linkedin className="w-4 h-4 text-[#0077b5]" />
                <span>Tip: Paste your LinkedIn Profile URL for automatic analysis.</span>
                </div>
            </div>
            )}
        </div>
      </div>

      {/* Job Section */}
      <div className="backdrop-blur-2xl p-1 rounded-3xl shadow-2xl transition-all duration-300 bg-gradient-to-b from-white/80 to-white/40 dark:from-slate-900/70 dark:to-slate-900/30 border border-white/20 dark:border-white/10">
         <div className="bg-white/50 dark:bg-[#0B0F17]/60 rounded-[22px] p-8 md:p-10 space-y-8">
            <div className="border-b border-slate-200/50 dark:border-white/5 pb-6">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white transition-colors">2. The Target Role</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 uppercase tracking-wider">Company Name</label>
                <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Google, OpenAI, Stripe"
                className="w-full p-4 rounded-xl outline-none transition-all duration-300 bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500/30 dark:bg-black/30 dark:border-white/10 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-white/10 dark:focus:border-white/20"
                />
            </div>
            <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 uppercase tracking-wider">Role Title</label>
                <input
                type="text"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className="w-full p-4 rounded-xl outline-none transition-all duration-300 bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500/30 dark:bg-black/30 dark:border-white/10 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-white/10 dark:focus:border-white/20"
                />
            </div>
            </div>
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 uppercase tracking-wider">Job Description or Posting URL</label>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Optional</span>
                </div>
                <textarea
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Paste the job description or the URL to the job posting..."
                className="w-full h-32 p-4 rounded-xl outline-none resize-none text-base transition-all duration-300 bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500/30 dark:bg-black/30 dark:border-white/10 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-white/10 dark:focus:border-white/20"
                />
            </div>
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-center pt-8">
        <button
          onClick={handleStart}
          disabled={isLoading || (!resume && !resumeText) || !company || !jobRole}
          className="group relative px-12 py-5 rounded-2xl font-bold text-lg tracking-wide transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none 
          bg-gradient-to-b from-white to-slate-100 text-slate-900 shadow-xl border border-white/50 
          hover:shadow-2xl hover:from-white hover:to-white 
          dark:shadow-[0_0_30px_rgba(255,255,255,0.1)] dark:hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] dark:border-white/20"
        >
          {isLoading ? (
             <span className="flex items-center">
               <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               Analyzing Profile...
             </span>
          ) : (
            <span>Start Interview Preparation</span>
          )}
        </button>
      </div>
    </div>
  );
};