import React, { useState } from 'react';
import { InterviewResult } from '../types';
import ReactMarkdown from 'react-markdown';
import { Download, ChevronDown, ChevronUp, Award, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface ResultsSectionProps {
  result: InterviewResult;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<'feedback' | 'resume'>('feedback');
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  const handleDownloadResume = () => {
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(result.improvedResumeMarkdown, 180);
    let y = 15;
    const lineHeight = 7;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    for(let i = 0; i < splitText.length; i++) {
        if (y > 280) {
            doc.addPage();
            y = 15;
        }
        doc.text(splitText[i], 15, y);
        y += lineHeight;
    }
    
    doc.save('Improved_Resume.pdf');
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      
      {/* Header / Score Card */}
      <div className="backdrop-blur-2xl p-1 rounded-3xl shadow-2xl mb-12 transition-all duration-300 bg-gradient-to-b from-white/80 to-white/40 dark:from-slate-900/70 dark:to-slate-900/30 border border-white/20 dark:border-white/10">
         <div className="bg-white/50 dark:bg-[#0B0F17]/60 rounded-[22px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            
            {/* Decorative background glows (no purple) */}
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] bg-sky-100 dark:bg-sky-900/10 pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-[100px] bg-slate-200 dark:bg-slate-800/10 pointer-events-none"></div>
            
            <div className="flex-1 space-y-6 relative z-10 text-center md:text-left">
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400">
                    <Award className="w-4 h-4" />
                    <span>AI Analysis Complete</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors">Performance Overview</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg transition-colors max-w-2xl">{result.summary}</p>
            </div>
            <div className="flex flex-col items-center justify-center p-8 rounded-2xl backdrop-blur-md min-w-[260px] relative z-10 border transition-colors bg-white/60 border-white/50 shadow-lg dark:bg-black/20 dark:border-white/5">
                <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold mb-2">Match Score</span>
                <span className="text-8xl font-bold mb-4 tracking-tighter text-slate-900 dark:text-white dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-colors">{result.overallScore}</span>
                <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30 transition-colors">
                    {result.percentile}
                </span>
            </div>
         </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-10 space-x-2 bg-slate-100/50 dark:bg-white/5 p-1.5 rounded-full w-fit mx-auto backdrop-blur-sm border border-slate-200/50 dark:border-white/5">
          <button
            onClick={() => setActiveTab('feedback')}
            className={`px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeTab === 'feedback' 
                ? 'bg-white text-slate-900 shadow-md dark:bg-slate-800 dark:text-white' 
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
              Question Analysis
          </button>
          <button
            onClick={() => setActiveTab('resume')}
            className={`px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'resume' 
                ? 'bg-white text-slate-900 shadow-md dark:bg-slate-800 dark:text-white' 
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
              <FileText className="w-4 h-4" />
              <span>Improved Resume</span>
          </button>
      </div>

      {/* Content */}
      {activeTab === 'feedback' ? (
          <div className="space-y-4">
              {result.detailedFeedback.map((item) => (
                  <div 
                    key={item.questionId} 
                    className={`backdrop-blur-md rounded-2xl shadow-sm border transition-all duration-300 overflow-hidden ${
                        expandedQuestion === item.questionId 
                        ? 'bg-white border-slate-300 dark:border-white/20 dark:bg-white/10 shadow-lg' 
                        : 'bg-white/60 border-slate-200 hover:border-slate-300 dark:bg-white/5 dark:border-white/5 dark:hover:border-white/10'
                    }`}
                  >
                      <button 
                        onClick={() => setExpandedQuestion(expandedQuestion === item.questionId ? null : item.questionId)}
                        className="w-full flex items-start justify-between p-6 md:p-8 text-left group"
                      >
                          <div className="flex-1 pr-6">
                              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-400 transition-colors">Question {item.questionId}</span>
                              <h3 className="text-xl font-semibold mt-2 text-slate-800 group-hover:text-slate-900 dark:text-slate-200 dark:group-hover:text-white transition-colors leading-snug">{item.questionText}</h3>
                          </div>
                          <div className="mt-2 p-2 rounded-full transition-colors bg-slate-100 text-slate-400 group-hover:text-slate-600 group-hover:bg-slate-200 dark:bg-white/5 dark:text-slate-500 dark:group-hover:text-white dark:group-hover:bg-white/10">
                              {expandedQuestion === item.questionId ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                          </div>
                      </button>
                      
                      {expandedQuestion === item.questionId && (
                          <div className="px-8 pb-10 pt-2 border-t space-y-8 bg-slate-50/80 border-slate-200 dark:border-white/5 dark:bg-black/20">
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">Your Answer</h4>
                                    <p className="text-base italic p-6 rounded-xl border bg-white border-slate-200 text-slate-700 dark:bg-black/20 dark:border-white/5 dark:text-slate-300 leading-relaxed">
                                        "{item.userAnswer}"
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <h4 className="flex items-center text-sm font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                                            <CheckCircle2 className="w-4 h-4 mr-2" /> Strengths
                                        </h4>
                                        <ul className="space-y-2">
                                            {item.strengths.map((s, i) => (
                                                <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start">
                                                    <span className="mr-2 mt-1.5 w-1 h-1 rounded-full bg-emerald-500 shrink-0"></span>
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="space-y-3">
                                        <h4 className="flex items-center text-sm font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                                            <AlertCircle className="w-4 h-4 mr-2" /> Areas for Improvement
                                        </h4>
                                        <ul className="space-y-2">
                                            {item.weaknesses.map((w, i) => (
                                                <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start">
                                                    <span className="mr-2 mt-1.5 w-1 h-1 rounded-full bg-amber-500 shrink-0"></span>
                                                    {w}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="p-6 rounded-xl border bg-sky-50 border-sky-100 dark:bg-sky-900/10 dark:border-sky-500/10">
                                    <h4 className="text-sm font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300 mb-3">Coach's Insight</h4>
                                    <p className="text-base text-sky-900 dark:text-sky-200 leading-relaxed">{item.improvementSuggestion}</p>
                                </div>
                                
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">Top 0.1% Model Answer</h4>
                                    <div className="text-base p-6 rounded-xl border bg-white border-slate-200 text-slate-700 dark:text-slate-300 dark:bg-white/5 dark:border-white/5">
                                        <ReactMarkdown className="prose prose-slate dark:prose-invert max-w-none">{item.modelAnswer}</ReactMarkdown>
                                    </div>
                                </div>
                          </div>
                      )}
                  </div>
              ))}
          </div>
      ) : (
          <div className="backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden bg-white/80 border-slate-200 dark:bg-white/5 dark:border-white/10">
              <div className="p-6 border-b flex justify-between items-center bg-slate-50 border-slate-200 dark:bg-black/20 dark:border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10">
                         <FileText className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-white">Optimized Resume Preview</span>
                  </div>
                  <button 
                    onClick={handleDownloadResume}
                    className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 
                    bg-gradient-to-b from-white to-slate-100 text-slate-900 shadow-md border border-white/50 hover:shadow-lg hover:scale-[1.02]
                    dark:shadow-[0_0_20px_rgba(255,255,255,0.1)] dark:border-white/20"
                  >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                  </button>
              </div>
              <div className="p-10 md:p-16 prose max-w-none prose-slate dark:prose-invert text-slate-700 dark:text-slate-300 leading-relaxed">
                  <ReactMarkdown>{result.improvedResumeMarkdown}</ReactMarkdown>
              </div>
          </div>
      )}
    </div>
  );
};