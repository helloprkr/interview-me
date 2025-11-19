import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { QuestionInterface } from './components/QuestionInterface';
import { ResultsSection } from './components/ResultsSection';
import { AppState, ResumeData, JobData, Question, Answer, InterviewResult } from './types';
import { generateQuestions, analyzeInterview } from './services/geminiService';

const App: React.FC = () => {
  // Check system preference or default to dark
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [jobData, setJobData] = useState<JobData | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [interviewResult, setInterviewResult] = useState<InterviewResult | null>(null);

  // Apply theme class to html element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleStartInterview = async (resume: ResumeData, job: JobData) => {
    try {
      setResumeData(resume);
      setJobData(job);
      setAppState(AppState.GENERATING_QUESTIONS);

      const generatedQuestions = await generateQuestions(resume, job);
      setQuestions(generatedQuestions);
      setAppState(AppState.INTERVIEW);
    } catch (error) {
      console.error(error);
      alert("Failed to generate questions. Please try again.");
      setAppState(AppState.IDLE);
    }
  };

  const handleInterviewComplete = async (answers: Answer[]) => {
    if (!resumeData || !jobData) return;
    
    try {
      setAppState(AppState.ANALYZING);
      const result = await analyzeInterview(resumeData, jobData, questions, answers);
      setInterviewResult(result);
      setAppState(AppState.RESULTS);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please try submitting again.");
      setAppState(AppState.INTERVIEW);
    }
  };

  return (
    <div className="min-h-screen w-full transition-colors duration-700 bg-slate-50 dark:bg-[#0B0F17]">
      {/* Ambient Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-sky-200/20 dark:bg-sky-900/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-slate-200/20 dark:bg-slate-800/10 blur-[120px]" />
      </div>

      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main className="relative z-10 pt-40 px-6 md:px-8 pb-20 max-w-6xl mx-auto">
        {appState === AppState.IDLE && (
          <InputSection 
            onSubmit={handleStartInterview} 
            isLoading={false}
          />
        )}

        {appState === AppState.GENERATING_QUESTIONS && (
           <InputSection 
            onSubmit={() => {}} 
            isLoading={true}
          />
        )}

        {appState === AppState.INTERVIEW && (
          <QuestionInterface 
            questions={questions} 
            onComplete={handleInterviewComplete}
            isAnalyzing={false}
          />
        )}

        {appState === AppState.ANALYZING && (
           <QuestionInterface 
             questions={questions} 
             onComplete={() => {}}
             isAnalyzing={true}
           />
        )}

        {appState === AppState.RESULTS && interviewResult && (
          <ResultsSection result={interviewResult} />
        )}
      </main>
    </div>
  );
};

export default App;