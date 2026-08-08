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
}
