export interface Topic {
  id: string;
  number: string; // e.g. "1.1"
  title: string;
  concept: string;
  daily?: string;
  tools?: string;
  bridge?: string;
  interviewQuestions?: string[];
  advancedQuestions?: string[];
  sampleAnswer?: { q: string; a: string };
}

export interface TechQuestion {
  id: string;
  category: string;
  track: "CIB" | "AWM" | "Both";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  question: string;
  answer?: string;
}

export interface BehaviouralQuestion {
  id: string;
  category: string;
  question: string;
  anchor?: string;
  guidance: string;
}

export interface Exchange {
  speaker: "Interviewer" | "Candidate";
  text: string;
}

export interface MockRound {
  id: string;
  title: string;
  description: string;
  exchanges: Exchange[];
}

export interface ResumeItem {
  id: string;
  title: string;
  claim: string;
  questions: { q: string; guidance: string }[];
  bridge: string;
}

export interface TalkingPoint {
  id: string;
  title: string;
  content: string;
}

export interface StudyDay {
  day: string;
  focus: string;
  tasks: string[];
}
