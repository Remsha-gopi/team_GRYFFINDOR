export type Domain =
  | "Web Development"
  | "AI/ML"
  | "Python"
  | "DSA & Problem Solving"
  | "Backend Development";

export interface User {
  name: string;
  email: string;
  password?: string;
  college: string;
  domain: Domain;
  currentDay: number;
  streak: number;
  longestStreak: number;
  graceTokensRemaining: number;
  totalGraceTokens: number;
  completionPercent: number;
  completedDays: number[];
  completionDate?: string;
}

/** Unified task schema used across all 5 domains */
export interface CurriculumTask {
  day: number;
  domain: string;
  title: string;
  timeEstimate: string;
  brief: string;
  requirements: string[];
  expectedOutput: string;
}

/** Legacy interface kept for backward-compat with mockData.json domainTasks */
export interface DomainTask {
  day: number;
  domain: Domain;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: string;
  skills: string[];
  requirements: string[];
  expectedOutput: string;
}

export interface Student {
  name: string;
  streak: number;
  longestStreak: number;
  completionPercent: number;
  track: string;
  joinedDay: number;
  graceTokensRemaining: number;
  totalGraceTokens: number;
  college: string;
  avatarInitials: string;
}

export interface DayEntry {
  day: number;
  title: string;
  description: string;
  status: "completed" | "missed" | "pending" | "today";
}

export interface CommitPreview {
  repoName: string;
  commitMessage: string;
  filesChanged: number;
  linesAdded: number;
  linesRemoved: number;
  codeSnippet: string;
}

export interface LinkedinPreview {
  postText: string;
  authorName: string;
  timestamp: string;
}

export interface Submission {
  day: number;
  githubUrl: string;
  linkedinUrl: string;
  submittedAt: string;
  commitPreview: CommitPreview;
  linkedinPreview: LinkedinPreview;
}

export interface MockData {
  student: Student;
  days: DayEntry[];
  submissions: Submission[];
  mockCommitPreviews: CommitPreview[];
  mockLinkedinPreviews: LinkedinPreview[];
  domainTasks: Record<string, DomainTask>;
}
