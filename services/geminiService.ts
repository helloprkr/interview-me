import { GoogleGenAI, Type, Schema } from "@google/genai";
import { JobData, ResumeData, Question, InterviewResult } from "../types";

// Initialize API Client
// Using process.env.API_KEY as strictly required.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

/**
 * Generates interview questions based on resume and job description.
 */
export const generateQuestions = async (
  resume: ResumeData,
  job: JobData
): Promise<Question[]> => {
  const parts: any[] = [];

  // 1. Add Resume Context
  if (resume.fileData && resume.mimeType) {
    parts.push({
      inlineData: {
        data: resume.fileData,
        mimeType: resume.mimeType,
      },
    });
    parts.push({ text: "Here is the candidate's resume (see attached file)." });
  } else if (resume.text) {
    if (resume.text.trim().toLowerCase().startsWith('http')) {
        parts.push({ text: `CANDIDATE PROFILE URL: ${resume.text}\nNote: Use this URL as context. If you cannot access the URL, please generate relevant questions based on a standard profile for the target role described below.` });
    } else {
        parts.push({ text: `CANDIDATE RESUME/EXPERIENCE:\n${resume.text}` });
    }
  }

  // 2. Add Job Context
  let jobContext = `TARGET ROLE: ${job.role}\nTARGET COMPANY: ${job.company}`;
  if (job.description) {
    jobContext += `\nJOB DESCRIPTION:\n${job.description}`;
  }
  if (job.url) {
    jobContext += `\nJOB POSTING URL: ${job.url}`;
  }
  parts.push({ text: jobContext });

  // 3. Add Prompt Instruction
  parts.push({
    text: `
      You are an expert executive interviewer at a top-tier firm. 
      Based on the candidate's background and the target role, generate a list of 5-7 interview questions.
      
      The questions must follow a progression:
      1. Start with an easy ice-breaker or background question.
      2. Move to skill-based questions relevant to the role.
      3. End with detailed, nuanced, and challenging behavioral or situational questions.
      
      Do not ask for generic trivia. Ask questions that probe the specific experience listed in the resume vs the requirements of the job.
    `,
  });

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.INTEGER },
        text: { type: Type.STRING },
        difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard", "Nuanced"] },
        context: { type: Type.STRING, description: "Brief reasoning why this question is relevant." },
      },
      required: ["id", "text", "difficulty"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are a rigorous but fair hiring manager. Generate high-quality interview questions.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as Question[];
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
};

/**
 * Analyzes answers and provides feedback + improved resume.
 */
export const analyzeInterview = async (
  resume: ResumeData,
  job: JobData,
  questions: Question[],
  answers: { questionId: number; text: string }[]
): Promise<InterviewResult> => {
  const parts: any[] = [];

  // Add Resume
  if (resume.fileData && resume.mimeType) {
    parts.push({
      inlineData: {
        data: resume.fileData,
        mimeType: resume.mimeType,
      },
    });
  } else if (resume.text) {
    parts.push({ text: `ORIGINAL RESUME/PROFILE:\n${resume.text}` });
  }

  // Add Transcript
  let transcript = "INTERVIEW TRANSCRIPT:\n";
  questions.forEach((q) => {
    const ans = answers.find((a) => a.questionId === q.id);
    transcript += `Q: ${q.text} (${q.difficulty})\nA: ${ans?.text || "No answer provided."}\n\n`;
  });
  parts.push({ text: transcript });

  // Add Context
  parts.push({
    text: `
      TARGET ROLE: ${job.role} at ${job.company}.
      
      Task 1: Analyze the candidate's performance. Be critical and nuanced. Compare them to top 0.1% candidates.
      Task 2: Provide detailed feedback for each question.
      Task 3: Rewrite the candidate's resume to better highlight the skills demonstrated in the interview and align them with the target role. 
             The resume should be in valid Markdown format. It should be truthful to their experience but phrased more impactfully.
    `,
  });

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      overallScore: { type: Type.INTEGER, description: "Score from 0 to 100" },
      percentile: { type: Type.STRING, description: "e.g. Top 10%" },
      summary: { type: Type.STRING, description: "Executive summary of performance" },
      detailedFeedback: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            questionId: { type: Type.INTEGER },
            questionText: { type: Type.STRING },
            userAnswer: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvementSuggestion: { type: Type.STRING },
            modelAnswer: { type: Type.STRING, description: "An example of a top 0.1% answer." },
          },
        },
      },
      improvedResumeMarkdown: { type: Type.STRING, description: "The full text of the improved resume in Markdown." },
    },
    required: ["overallScore", "summary", "detailedFeedback", "improvedResumeMarkdown"],
  };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No analysis response");
    return JSON.parse(text) as InterviewResult;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};