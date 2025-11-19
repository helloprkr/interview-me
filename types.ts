export enum AppState {
  IDLE = 'IDLE',
  GENERATING_QUESTIONS = 'GENERATING_QUESTIONS',
  INTERVIEW = 'INTERVIEW',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
}

export interface ResumeData {
  text?: string;
  fileData?: string; // Base64
  mimeType?: string;
  fileName?: string;
}

export interface JobData {
  role: string;
  company: string;
  description?: string;
  url?: string;
}

export interface Question {
  id: number;
  text: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Nuanced';
  context?: string; // Why this question was asked
}

export interface Answer {
  questionId: number;
  text: string;
}

export interface QuestionFeedback {
  questionId: number;
  questionText: string;
  userAnswer: string;
  strengths: string[];
  weaknesses: string[];
  improvementSuggestion: string;
  modelAnswer: string; // An ideal answer example
}

export interface InterviewResult {
  overallScore: number; // 0-100
  percentile: string; // e.g. "Top 5%"
  summary: string;
  detailedFeedback: QuestionFeedback[];
  improvedResumeMarkdown: string;
}
