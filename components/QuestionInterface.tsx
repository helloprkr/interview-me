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
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      
      {/* Progress Bar */}
      <div className="mb-8 space-y-2">
        <div className="flex justify-between text-sm font-medium text-slate-500">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-slate-900 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-slate-100 min-h-[400px] flex flex-col relative overflow-hidden">
        
        {/* Decorator */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-200 via-slate-400 to-slate-200" />
        
        <div className="mb-6">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase mb-4
                ${currentQuestion.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800' : ''}
                ${currentQuestion.difficulty === 'Medium' ? 'bg-blue-100 text-blue-800' : ''}
                ${currentQuestion.difficulty === 'Hard' ? 'bg-amber-100 text-amber-800' : ''}
                ${currentQuestion.difficulty === 'Nuanced' ? 'bg-rose-100 text-rose-800' : ''}
            `}>
                {currentQuestion.difficulty}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-medium text-slate-900 leading-tight">
                {currentQuestion.text}
            </h2>
             {currentQuestion.context && (
                <p className="mt-4 text-sm text-slate-500 italic border-l-2 border-slate-200 pl-3">
                    Context: {currentQuestion.context}
                </p>
            )}
        </div>

        <div className="flex-1">
            <textarea
                ref={textareaRef}
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer here... Be as detailed as you would be in a real interview."
                className="w-full h-full min-h-[200px] p-4 bg-slate-50 rounded-xl border-0 focus:ring-2 focus:ring-slate-200 text-slate-700 text-lg leading-relaxed resize-none transition-all placeholder:text-slate-300"
            />
        </div>

        <div className="mt-8 flex justify-between items-center">
            <button
                onClick={handlePrev}
                disabled={currentIndex === 0 || isAnalyzing}
                className="flex items-center space-x-2 text-slate-400 hover:text-slate-600 disabled:opacity-0 transition-colors font-medium"
            >
                <ArrowLeft className="w-5 h-5" />
                <span>Previous</span>
            </button>

            <button
                onClick={handleNext}
                disabled={!currentAnswer.trim() || isAnalyzing}
                className="group flex items-center space-x-3 bg-slate-900 text-white pl-6 pr-5 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
            >
                <span>{currentIndex === questions.length - 1 ? 'Submit Interview' : 'Next Question'}</span>
                {isAnalyzing ? (
                     <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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
  );
};
