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
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-2xl mb-10 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="flex-1 space-y-4">
             <div className="inline-flex items-center space-x-2 bg-slate-800 px-3 py-1 rounded-full text-sm text-slate-300">
                 <Award className="w-4 h-4 text-emerald-400" />
                 <span>AI Analysis Complete</span>
             </div>
             <h2 className="text-4xl font-bold">Performance Overview</h2>
             <p className="text-slate-400 leading-relaxed text-lg">{result.summary}</p>
         </div>
         <div className="flex flex-col items-center justify-center bg-white/10 p-6 rounded-2xl backdrop-blur-sm min-w-[200px]">
             <span className="text-sm text-slate-300 uppercase tracking-wider font-semibold">Match Score</span>
             <span className="text-6xl font-bold text-white my-2">{result.overallScore}</span>
             <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-medium">
                {result.percentile}
             </span>
         </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8 space-x-4">
          <button
            onClick={() => setActiveTab('feedback')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === 'feedback' 
                ? 'bg-white text-slate-900 shadow-md ring-1 ring-slate-200' 
                : 'bg-transparent text-slate-500 hover:bg-slate-100'
            }`}
          >
              Question Analysis
          </button>
          <button
            onClick={() => setActiveTab('resume')}
            className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                activeTab === 'resume' 
                ? 'bg-white text-slate-900 shadow-md ring-1 ring-slate-200' 
                : 'bg-transparent text-slate-500 hover:bg-slate-100'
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
                    className={`bg-white rounded-xl shadow-sm border transition-all duration-300 overflow-hidden ${
                        expandedQuestion === item.questionId ? 'border-slate-300 ring-1 ring-slate-200' : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                      <button 
                        onClick={() => setExpandedQuestion(expandedQuestion === item.questionId ? null : item.questionId)}
                        className="w-full flex items-start justify-between p-6 text-left"
                      >
                          <div className="flex-1">
                              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Question {item.questionId}</span>
                              <h3 className="text-lg font-semibold text-slate-900 mt-1">{item.questionText}</h3>
                          </div>
                          <div className="ml-4 mt-1 text-slate-400">
                              {expandedQuestion === item.questionId ? <ChevronUp /> : <ChevronDown />}
                          </div>
                      </button>
                      
                      {expandedQuestion === item.questionId && (
                          <div className="px-6 pb-8 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-6">
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Your Answer Summary</h4>
                                    <p className="text-slate-600 text-sm italic bg-white p-3 rounded-lg border border-slate-200">
                                        "{item.userAnswer}"
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="flex items-center text-sm font-semibold text-emerald-700 mb-2">
                                            <CheckCircle2 className="w-4 h-4 mr-1" /> Strengths
                                        </h4>
                                        <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                                            {item.strengths.map((s, i) => <li key={i}>{s}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="flex items-center text-sm font-semibold text-amber-700 mb-2">
                                            <AlertCircle className="w-4 h-4 mr-1" /> Areas for Improvement
                                        </h4>
                                        <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                                            {item.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                                        </ul>
                                    </div>
                                </div>

                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                    <h4 className="text-sm font-semibold text-blue-900 mb-2">Coach's Suggestion</h4>
                                    <p className="text-sm text-blue-800 leading-relaxed">{item.improvementSuggestion}</p>
                                </div>
                                
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Model Answer (Top 0.1%)</h4>
                                    <div className="text-sm text-slate-600 bg-slate-800 text-slate-200 p-4 rounded-xl">
                                        <ReactMarkdown>{item.modelAnswer}</ReactMarkdown>
                                    </div>
                                </div>
                          </div>
                      )}
                  </div>
              ))}
          </div>
      ) : (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-slate-500" />
                    <span className="font-semibold text-slate-700">Optimized Resume Preview</span>
                  </div>
                  <button 
                    onClick={handleDownloadResume}
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                  >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                  </button>
              </div>
              <div className="p-8 md:p-12 prose prose-slate max-w-none">
                  <ReactMarkdown>{result.improvedResumeMarkdown}</ReactMarkdown>
              </div>
          </div>
      )}
    </div>
  );
};
