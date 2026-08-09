"use client";

import { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import SubmissionForm from "@/components/SubmissionForm";
import CommitPreviewCard from "@/components/CommitPreviewCard";
import LinkedInPreviewCard from "@/components/LinkedInPreviewCard";
import { useAuth } from "@/context/AuthContext";

import { getDomainTask, getCurriculumTask } from "@/lib/helpers";
import mockDataRaw from "@/data/mockData.json";
import type { MockData, DayEntry, Submission, CommitPreview, LinkedinPreview, Domain } from "@/lib/types";

const mockData = mockDataRaw as unknown as MockData;

interface DayClientProps {
  dayNumber: number;
}

export default function DayClient({ dayNumber }: DayClientProps) {
  const { user } = useAuth();
  const { days, submissions } = mockData;

  const currentUser = user || {
    name: "Arjun Mehta",
    email: "arjun@bits-pilani.ac.in",
    college: "BITS Pilani",
    domain: "Web Development" as Domain,
    currentDay: 12,
    streak: 10,
    longestStreak: 10,
    graceTokensRemaining: 1,
    totalGraceTokens: 2,
    completionPercent: 18,
    completedDays: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11],
  };

  const domain = currentUser.domain || "Web Development";
  const curriculumTask = getCurriculumTask(domain, dayNumber);
  const domainTask = curriculumTask
    ? {
        day: dayNumber,
        domain: domain,
        title: curriculumTask.title,
        description: curriculumTask.brief,
        estimatedTime: curriculumTask.timeEstimate,
        difficulty: dayNumber <= 15 ? "Easy" : dayNumber <= 40 ? "Medium" : "Hard",
        skills: [domain, "Coding", "Public Proof"],
        requirements: curriculumTask.requirements,
        expectedOutput: curriculumTask.expectedOutput,
      }
    : getDomainTask(domain, dayNumber);

  const rawDay = days.find((d: DayEntry) => d.day === dayNumber) ?? null;

  // Calculate day status based on user completion / active status
  let calculatedStatus: "completed" | "missed" | "today" | "pending" = "pending";
  if (currentUser.completedDays?.includes(dayNumber)) {
    calculatedStatus = "completed";
  } else if (dayNumber === currentUser.currentDay) {
    calculatedStatus = "today";
  } else if (rawDay?.status === "missed") {
    calculatedStatus = "missed";
  } else if (dayNumber < currentUser.currentDay) {
    calculatedStatus = "missed";
  }

  const day = (rawDay || (dayNumber >= 1 && dayNumber <= 60))
    ? {
        day: dayNumber,
        title: domainTask.title,
        description: domainTask.description,
        status: calculatedStatus,
      }
    : null;

  const existingSubmission =
    submissions.find((s: Submission) => s.day === dayNumber) ?? null;

  const [submitted, setSubmitted] = useState(!!existingSubmission);
  const [submissionData, setSubmissionData] = useState<{
    githubUrl: string;
    linkedinUrl: string;
    commitPreview: CommitPreview;
    linkedinPreview: LinkedinPreview;
    submittedAt: string;
  } | null>(
    existingSubmission
      ? {
          githubUrl: existingSubmission.githubUrl,
          linkedinUrl: existingSubmission.linkedinUrl,
          commitPreview: existingSubmission.commitPreview,
          linkedinPreview: existingSubmission.linkedinPreview,
          submittedAt: existingSubmission.submittedAt,
        }
      : null
  );

  const [graceUsed, setGraceUsed] = useState(false);

  // Navigation helpers
  const prevDay = dayNumber > 1 ? dayNumber - 1 : null;
  const nextDay = dayNumber < 60 ? dayNumber + 1 : null;

  const handleSubmit = (data: {
    githubUrl: string;
    linkedinUrl: string;
    commitPreview: CommitPreview;
    linkedinPreview: LinkedinPreview;
  }) => {
    setSubmissionData({
      ...data,
      submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  };

  const handleUseGraceToken = () => {
    setGraceUsed(true);
  };

  // Invalid day fallback
  if (!day) {
    return (
      <AppLayout>
        <div className="p-6 max-w-2xl mx-auto py-16 text-center space-y-4">
          <div className="glass-panel p-8">
            <div className="text-4xl mb-2">🔍</div>
            <h1 className="text-xl font-bold text-text-primary mb-1">
              Day {dayNumber} Not Found
            </h1>
            <p className="text-xs text-text-secondary mb-6">
              Valid challenge days range from Day 1 through Day 60.
            </p>
            <Link
              href="/dashboard"
              className="btn-primary-gradient inline-block px-6 py-2.5 rounded-xl text-xs font-bold"
            >
              Back to Dashboard →
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  const statusConfig = {
    completed: {
      badge: "Completed",
      badgeClass: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
      icon: "✅",
    },
    missed: {
      badge: "Missed",
      badgeClass: "bg-rose-500/20 text-rose-400 border border-rose-500/30",
      icon: "❌",
    },
    today: {
      badge: "Today Active",
      badgeClass: "bg-accent/20 text-accent-light border border-accent/40 animate-pulse",
      icon: "🎯",
    },
    pending: {
      badge: "Locked",
      badgeClass: "bg-bg-tertiary text-text-muted border border-border",
      icon: "🔒",
    },
  };

  const config = statusConfig[day.status];

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6 pb-24">
        
        {/* TOP DAY NAV BAR */}
        <div className="flex items-center justify-between glass-panel p-2 sm:p-3 px-3 sm:px-5 bg-bg-secondary min-h-[48px]">
          {prevDay ? (
            <Link
              href={`/day/${prevDay}`}
              className="text-xs font-bold text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 min-h-[44px] px-2 rounded-lg hover:bg-bg-tertiary"
            >
              <span>← Day {prevDay}</span>
            </Link>
          ) : (
            <span className="text-[11px] text-text-muted px-1">Start of Challenge</span>
          )}

          <Link
            href="/dashboard"
            className="text-xs font-mono font-bold text-accent-light hover:underline uppercase tracking-wider min-h-[44px] flex items-center px-2"
          >
            Dashboard
          </Link>

          {nextDay ? (
            <Link
              href={`/day/${nextDay}`}
              className="text-xs font-bold text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 min-h-[44px] px-2 rounded-lg hover:bg-bg-tertiary"
            >
              <span>Day {nextDay} →</span>
            </Link>
          ) : (
            <span className="text-[11px] text-text-muted px-1">End of Challenge</span>
          )}
        </div>

        {/* DAY HEADER PANEL */}
        <section className="glass-panel p-6 sm:p-8 space-y-4 border-accent/40 bg-gradient-to-br from-bg-secondary via-bg-tertiary/50 to-accent-subtle/30">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${config.badgeClass}`}>
                {config.badge}
              </span>
              <span className="text-xs font-mono font-bold text-text-muted">
                Day {day.day} of 60
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-pink/20 text-secondary-pink font-mono text-[10px] font-bold">
                {domain} Track
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-bg-tertiary text-text-secondary text-xs font-mono">
                ⏱️ {domainTask.estimatedTime}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold">
                +120 XP
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            {day.title}
          </h1>

          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
            {day.description}
          </p>

          {/* REQUIREMENTS CHECKLIST */}
          {domainTask.requirements && (
            <div className="p-4 rounded-xl bg-bg-primary/70 border border-border space-y-2 mt-4">
              <div className="text-xs font-bold text-accent-light uppercase tracking-wider">
                Requirements Checklist &bull; {domain} Track
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-secondary">
                {domainTask.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-[11px] font-mono text-text-muted border-t border-border/50">
                <span className="font-bold text-text-primary">Expected Output: </span>
                <span>{domainTask.expectedOutput}</span>
              </div>
            </div>
          )}

          <div className="pt-3 flex flex-wrap gap-2 border-t border-border/50">
            {domainTask.skills.map((tag) => (
              <span key={tag} className="text-[10px] font-mono text-text-muted bg-bg-tertiary/60 px-2 py-0.5 rounded-md border border-border/40">
                #{tag}
              </span>
            ))}
          </div>
        </section>

        {/* CONFIRMED STREAK EXTENSION CELEBRATION */}
        {submitted && submissionData && (
          <section className="glass-panel p-6 border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 to-bg-secondary text-center space-y-2 animate-scale-in">
            <div className="text-4xl animate-bounce">🔥</div>
            <h2 className="text-xl font-extrabold text-emerald-400">
              🔥 Streak extended — Day {dayNumber} complete.
            </h2>
            <p className="text-xs text-text-secondary max-w-md mx-auto">
              GitHub + LinkedIn proof verified. Your streak is officially active and growing!
            </p>
            <p className="text-[11px] font-mono text-text-muted pt-1">
              Submitted: {new Date(submissionData.submittedAt).toLocaleString("en-IN")}
            </p>
          </section>
        )}

        {/* SUBMISSION FORM FOR ALL DAYS & ALL PROFILES */}
        {!submitted && day.status !== "missed" && (
          <section className="glass-panel p-6 border-accent/40">
            <SubmissionForm dayNumber={dayNumber} onSubmit={handleSubmit} />
          </section>
        )}

        {/* SUBMITTED / COMPLETED — PROOF CARDS */}
        {(submitted || day.status === "completed") && submissionData && (
          <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-2">
              <span>Verified Proof Cards</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px]">Public Proof</span>
            </h3>

            <CommitPreviewCard preview={submissionData.commitPreview} />
            <LinkedInPreviewCard preview={submissionData.linkedinPreview} />
          </section>
        )}

        {/* MISSED DAY — GRACE TOKEN RECOVERY CTA */}
        {day.status === "missed" && !graceUsed && (
          <section className="animate-slide-up">
            {(currentUser.graceTokensRemaining ?? 0) > 0 ? (
              <div className="glass-panel p-6 sm:p-8 border-warning/40 bg-gradient-to-br from-warning-subtle/30 via-bg-secondary to-bg-primary text-center space-y-4 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-warning/20 border border-warning/40 flex items-center justify-center text-3xl animate-pulse">
                  🛡️
                </div>

                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-1">
                    Save Your Streak with a Grace Token
                  </h3>
                  <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
                    You missed Day {day.day}, but you have active grace tokens. Use a token now to recover your streak!
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-tertiary border border-border text-xs text-text-muted font-mono">
                  <span>Tokens available:</span>
                  <span className="font-bold text-warning">
                    {currentUser.graceTokensRemaining} of {currentUser.totalGraceTokens ?? 2}
                  </span>
                </div>

                <div>
                  <button
                    id="use-grace-token"
                    onClick={handleUseGraceToken}
                    className="w-full sm:w-auto px-6 min-h-[48px] rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-xs uppercase tracking-wider hover:brightness-110 active:scale-98 transition-all shadow-[0_4px_20px_rgba(245,158,11,0.4)] cursor-pointer"
                  >
                    Use Grace Token — Save Streak 🛡️
                  </button>
                </div>
              </div>
            ) : (
              <div className="glass-panel p-6 text-center space-y-2">
                <div className="text-3xl mb-1">📅</div>
                <h3 className="text-base font-bold text-text-primary">
                  Day Closed
                </h3>
                <p className="text-xs text-text-secondary max-w-sm mx-auto">
                  This challenge day has passed. Focus on today&apos;s active challenge to start your new streak!
                </p>
              </div>
            )}
          </section>
        )}

        {/* Grace token used celebration */}
        {day.status === "missed" && graceUsed && (
          <section className="space-y-6 animate-scale-in">
            <div className="glass-panel p-5 border-emerald-500/40 bg-emerald-950/20 text-center space-y-1">
              <div className="text-3xl">🛡️✨</div>
              <h3 className="text-base font-bold text-emerald-400">
                Streak Successfully Saved!
              </h3>
              <p className="text-xs text-text-secondary">
                1 Grace Token redeemed. Your streak is safe! You can now submit your work below.
              </p>
            </div>

            <div className="glass-panel p-6 border-accent/40">
              <SubmissionForm dayNumber={dayNumber} onSubmit={handleSubmit} />
            </div>
          </section>
        )}

        {/* PENDING LOCKED DAY */}
        {day.status === "pending" && (
          <section className="glass-panel p-8 text-center space-y-3">
            <div className="text-4xl mb-1">🔒</div>
            <h3 className="text-base font-bold text-text-primary">
              Challenge Locked
            </h3>
            <p className="text-xs text-text-secondary max-w-sm mx-auto">
              This challenge unlocks on Day {day.day}. Complete today&apos;s active challenge first!
            </p>
            <Link
              href="/dashboard"
              className="btn-primary-gradient inline-block px-6 py-2.5 rounded-xl text-xs font-bold"
            >
              Go to Dashboard →
            </Link>
          </section>
        )}
      </div>
    </AppLayout>
  );
}
