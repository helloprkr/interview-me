import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { QuestionInterface } from './components/QuestionInterface';
import { ResultsSection } from './components/ResultsSection';
import { AppState, ResumeData, JobData, Question, Answer, InterviewResult } from './types';
import { generateQuestions, analyzeInterview } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [jobData, setJobData] = useState<JobData | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [interviewResult, setInterviewResult] = useState<InterviewResult | null>(null);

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
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-slate-200">
      <Header />
      
      <main className="pt-24 px-4 md:px-8 pb-12">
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
