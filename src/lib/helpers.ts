import type { MockData, DayEntry, Submission, CommitPreview, LinkedinPreview } from "./types";
import mockDataRaw from "@/data/mockData.json";

const mockData = mockDataRaw as MockData;

export function getStudentData(): MockData {
  return mockData;
}

export function getDayData(dayNumber: number): DayEntry | null {
  return mockData.days.find((d) => d.day === dayNumber) ?? null;
}

export function getSubmissionForDay(dayNumber: number): Submission | null {
  return mockData.submissions.find((s) => s.day === dayNumber) ?? null;
}

export function getTodayDay(): DayEntry | null {
  return mockData.days.find((d) => d.status === "today") ?? null;
}

export function getCompletedDays(): DayEntry[] {
  return mockData.days.filter((d) => d.status === "completed");
}

export function getMissedDays(): DayEntry[] {
  return mockData.days.filter((d) => d.status === "missed");
}

export function getCurrentDayNumber(): number {
  const today = mockData.days.find((d) => d.status === "today");
  return today?.day ?? 1;
}

import curriculumDataRaw from "@/data/mockData.json"; // keep if needed
import curriculumJson from "@/data/curriculum.json";
import type { CurriculumTask, Domain } from "./types";

const curriculumData = curriculumJson as Record<string, CurriculumTask[]>;

const DOMAIN_KEY_MAP: Record<Domain, string> = {
  "Python": "python",
  "AI/ML": "aiml",
  "Web Development": "web-development",
  "DSA & Problem Solving": "dsa",
  "Backend Development": "backend-development",
};

export function getCurriculumTask(domain: Domain | string, dayNumber: number): CurriculumTask | null {
  const key = DOMAIN_KEY_MAP[domain as Domain] || (typeof domain === "string" ? domain.toLowerCase().replace(/[^a-z0-9]/g, "-") : "");
  const tasks = curriculumData[key];
  if (!tasks || !Array.isArray(tasks)) {
    return null;
  }
  const task = tasks.find((t) => t.day === dayNumber);
  return task || null;
}

export function getRecentSubmissions(count: number = 3): Submission[] {
  return [...mockData.submissions]
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, count);
}

export function getDomainTask(domain: Domain, dayNumber: number): import("./types").DomainTask {
  const curr = getCurriculumTask(domain, dayNumber);
  if (curr) {
    return {
      day: dayNumber,
      domain: domain,
      title: curr.title,
      description: curr.brief,
      estimatedTime: curr.timeEstimate,
      difficulty: dayNumber <= 15 ? "Easy" : dayNumber <= 40 ? "Medium" : "Hard",
      skills: [domain, "Coding", "Public Proof"],
      requirements: curr.requirements,
      expectedOutput: curr.expectedOutput,
    };
  }

  const baseDay = getDayData(dayNumber);
  const title = baseDay ? baseDay.title : `Day ${dayNumber} Challenge`;
  const description = baseDay ? baseDay.description : `Complete your daily ${domain} challenge project and push your work to GitHub and LinkedIn.`;

  return {
    day: dayNumber,
    domain: domain,
    title: title,
    description: description,
    estimatedTime: "~45 min",
    difficulty: dayNumber <= 15 ? "Easy" : dayNumber <= 40 ? "Medium" : "Hard",
    skills: [domain, "Coding", "Public Proof"],
    requirements: [
      `Complete the ${title} specification for the ${domain} track`,
      "Write clean, modular, and documented code",
      "Push code commit to GitHub repository",
      "Post build progress update on LinkedIn"
    ],
    expectedOutput: `Verified code repository & public LinkedIn submission for Day ${dayNumber}`
  };
}

// Simulated preview fetch — cycles through mock previews
let commitPreviewIndex = 0;
let linkedinPreviewIndex = 0;

export function simulateCommitPreviewFetch(): Promise<CommitPreview> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const previews = mockData.mockCommitPreviews;
      if (previews.length === 0) {
        resolve({
          repoName: "my-project",
          commitMessage: "feat: add new feature",
          filesChanged: 3,
          linesAdded: 42,
          linesRemoved: 7,
          codeSnippet: "// Your code here",
        });
        return;
      }
      const preview = previews[commitPreviewIndex % previews.length];
      commitPreviewIndex++;
      resolve(preview);
    }, 800);
  });
}

export function simulateLinkedinPreviewFetch(): Promise<LinkedinPreview> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const previews = mockData.mockLinkedinPreviews;
      if (previews.length === 0) {
        resolve({
          postText: "Just shipped today's project! #60DayChallenge",
          authorName: "Student",
          timestamp: new Date().toISOString(),
        });
        return;
      }
      const preview = previews[linkedinPreviewIndex % previews.length];
      linkedinPreviewIndex++;
      resolve(preview);
    }, 800);
  });
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatDateTime(dateString: string): string {
  return `${formatDate(dateString)} at ${formatTime(dateString)}`;
}

export function getStatusColor(status: DayEntry["status"]): string {
  switch (status) {
    case "completed":
      return "bg-success";
    case "missed":
      return "bg-error";
    case "today":
      return "bg-accent";
    case "pending":
      return "bg-bg-tertiary";
    default:
      return "bg-bg-tertiary";
  }
}

export function getStatusLabel(status: DayEntry["status"]): string {
  switch (status) {
    case "completed":
      return "Completed";
    case "missed":
      return "Missed";
    case "today":
      return "Today";
    case "pending":
      return "Upcoming";
    default:
      return "Unknown";
  }
}

export function getDayProgress(days: DayEntry[]): {
  completed: number;
  missed: number;
  today: number;
  pending: number;
  total: number;
} {
  return {
    completed: days.filter((d) => d.status === "completed").length,
    missed: days.filter((d) => d.status === "missed").length,
    today: days.filter((d) => d.status === "today").length ? 1 : 0,
    pending: days.filter((d) => d.status === "pending").length,
    total: days.length,
  };
}
