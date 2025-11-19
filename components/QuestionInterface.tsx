import React, { useState, useEffect, useRef } from 'react';
import { Question, Answer } from '../types';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';

interface QuestionInterfaceProps {
  questions: Question[];
  onComplete: (answers: Answer[]) => void;
  isAnalyzing: boolean;
}

export const QuestionInterface: React.FC<QuestionInterfaceProps> = ({ questions, onComplete, isAnalyzing }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentAnswer, setCurrentAnswer] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentQuestion = questions[currentIndex];

  // Auto-focus and load previous answer if exists
  useEffect(() => {
    setCurrentAnswer(answers[currentQuestion.id] || '');
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [currentIndex, currentQuestion.id, answers]);

  const handleNext = () => {
    // Save current answer
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: currentAnswer }));

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Submit all
      const finalAnswers = questions.map(q => ({
        questionId: q.id,
        text: q.id === currentQuestion.id ? currentAnswer : answers[q.id] || ''
      }));
      onComplete(finalAnswers);
    }
  };

  const handlePrev = () => {
     // Save current answer before moving back
     setAnswers(prev => ({ ...prev, [currentQuestion.id]: currentAnswer }));
     if (currentIndex > 0) {
       setCurrentIndex(prev => prev - 1);
     }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
      
      {/* Progress Bar */}
      <div className="mb-10 space-y-4">
        <div className="flex justify-between text-sm font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400 transition-colors">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden border transition-colors bg-slate-100 border-slate-200 dark:bg-white/5 dark:border-white/5">
          <div 
            className="h-full bg-slate-900 dark:bg-white transition-all duration-500 ease-out dark:shadow-[0_0_15px_rgba(255,255,255,0.4)] shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="backdrop-blur-2xl p-1 rounded-3xl shadow-2xl transition-all duration-300 bg-gradient-to-b from-white/80 to-white/40 dark:from-slate-900/70 dark:to-slate-900/30 border border-white/20 dark:border-white/10">
        <div className="bg-white/50 dark:bg-[#0B0F17]/60 rounded-[22px] p-8 md:p-12 min-h-[500px] flex flex-col relative">
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-bold tracking-widest uppercase border
                        ${currentQuestion.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : ''}
                        ${currentQuestion.difficulty === 'Medium' ? 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/20' : ''}
                        ${currentQuestion.difficulty === 'Hard' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20' : ''}
                        ${currentQuestion.difficulty === 'Nuanced' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20' : ''}
                    `}>
                        {currentQuestion.difficulty}
                    </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-slate-900 dark:text-white leading-tight transition-colors">
                    {currentQuestion.text}
                </h2>
                {currentQuestion.context && (
                    <div className="mt-6 p-5 rounded-xl border-l-2 border-sky-500 transition-colors bg-sky-50/50 text-slate-600 dark:bg-white/5 dark:text-slate-400 dark:border-sky-400/50">
                        <p className="text-sm leading-relaxed">
                            <span className="font-semibold text-sky-700 dark:text-sky-300 mr-2">Context:</span>
                            {currentQuestion.context}
                        </p>
                    </div>
                )}
            </div>

            <div className="flex-1">
                <textarea
                    ref={textareaRef}
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Type your answer here... Be as detailed as you would be in a real interview."
                    className="w-full h-full min-h-[250px] p-6 rounded-xl border outline-none resize-none text-lg leading-relaxed transition-all focus:ring-2 bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-slate-200 focus:border-slate-400 dark:bg-black/20 dark:border-white/5 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-white/10 dark:focus:border-white/20"
                />
            </div>

            <div className="mt-10 flex justify-between items-center pt-8 border-t border-slate-200 dark:border-white/5 transition-colors">
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0 || isAnalyzing}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-0 dark:text-slate-500 dark:hover:text-white dark:hover:bg-white/5"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Previous</span>
                </button>

                <button
                    onClick={handleNext}
                    disabled={!currentAnswer.trim() || isAnalyzing}
                    className="group flex items-center space-x-3 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none 
                    bg-gradient-to-b from-white to-slate-100 text-slate-900 shadow-xl border border-white/50 
                    hover:shadow-2xl hover:from-white hover:to-white 
                    dark:shadow-[0_0_20px_rgba(255,255,255,0.1)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] dark:border-white/20"
                >
                    <span>{currentIndex === questions.length - 1 ? 'Submit Interview' : 'Next Question'}</span>
                    {isAnalyzing ? (
                        <svg className="animate-spin h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    ) : currentIndex === questions.length - 1 ? (
                        <Check className="w-5 h-5" />
                    ) : (
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    )}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};