import React, { useState, useCallback } from 'react';
import { Upload, FileText, Link as LinkIcon, CheckCircle, X } from 'lucide-react';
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
    const jobData: JobData = {
      role: jobRole,
      company: company,
      description: jobDesc
    };
    
    onSubmit(finalResume, jobData);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
          Master Your Next Interview
        </h1>
        <p className="text-lg text-slate-500 max-w-xl mx-auto">
          Upload your resume and tell us about the role. Our AI will rigorously test your skills and rewrite your resume to match.
        </p>
      </div>

      {/* Resume Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">1. Your Background</h2>
          <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setInputMode('upload')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${
                inputMode === 'upload' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Upload PDF
            </button>
            <button
              onClick={() => setInputMode('text')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${
                inputMode === 'text' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Paste Text/Link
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
            <div className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-colors ${
              resume ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-300 group-hover:border-slate-400 bg-slate-50'
            }`}>
              {resume ? (
                <>
                  <CheckCircle className="w-10 h-10 text-emerald-500 mb-3" />
                  <p className="text-sm font-medium text-slate-900">{resume.fileName}</p>
                  <p className="text-xs text-emerald-600 mt-1">Ready to analyze</p>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-slate-400 mb-3" />
                  <p className="text-sm font-medium text-slate-900">Drop your resume PDF here</p>
                  <p className="text-xs text-slate-500 mt-1">or click to browse</p>
                </>
              )}
            </div>
          </div>
        ) : (
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text or LinkedIn profile summary here..."
            className="w-full h-40 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none resize-none text-sm"
          />
        )}
      </div>

      {/* Job Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <h2 className="text-xl font-semibold text-slate-900">2. The Target Role</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Company Name</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google, OpenAI, Stripe"
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Role Title</label>
            <input
              type="text"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              placeholder="e.g. Senior Frontend Engineer"
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 outline-none transition-all"
            />
          </div>
        </div>
        <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Job Description / Context (Optional)</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              placeholder="Paste the job description here for better accuracy..."
              className="w-full h-32 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 outline-none resize-none text-sm"
            />
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-center pt-4">
        <button
          onClick={handleStart}
          disabled={isLoading || (!resume && !resumeText) || !company || !jobRole}
          className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center space-x-2"
        >
          {isLoading ? (
             <span className="flex items-center">
               <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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
