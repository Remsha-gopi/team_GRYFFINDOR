"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SubmissionForm from "@/components/SubmissionForm";
import CommitPreviewCard from "@/components/CommitPreviewCard";
import LinkedInPreviewCard from "@/components/LinkedInPreviewCard";

import mockDataRaw from "@/data/mockData.json";
import type { MockData, DayEntry, Submission, CommitPreview, LinkedinPreview } from "@/lib/types";

const mockData = mockDataRaw as MockData;

interface DayClientProps {
  dayNumber: number;
}

export default function DayClient({ dayNumber }: DayClientProps) {
  const { student, days, submissions } = mockData;

  const day = days.find((d: DayEntry) => d.day === dayNumber) ?? null;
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
      <>
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-16 text-center">
          <div className="glass-panel p-8 max-w-md mx-auto">
            <div className="text-4xl mb-3">🔍</div>
            <h1 className="text-xl font-bold text-text-primary mb-2">
              Day {dayNumber} Not Found
            </h1>
            <p className="text-xs text-text-secondary mb-6">
              Valid challenge days range from Day 1 through Day 60.
            </p>
            <Link
              href="/dashboard"
              className="btn-primary-gradient px-6 py-2.5 rounded-xl text-xs font-bold"
            >
              Back to Dashboard →
            </Link>
          </div>
        </main>
      </>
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
    <>
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 pb-24 space-y-6">
        {/* Top Day Navigation Bar */}
        <div className="flex items-center justify-between glass-panel p-2.5 px-4 bg-bg-secondary/60">
          {prevDay ? (
            <Link
              href={`/day/${prevDay}`}
              className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Day {prevDay}</span>
            </Link>
          ) : (
            <span className="text-xs text-text-muted">Start of Challenge</span>
          )}

          <Link
            href="/dashboard"
            className="text-xs font-mono font-bold text-accent-light hover:underline uppercase tracking-wider"
          >
            Dashboard
          </Link>

          {nextDay ? (
            <Link
              href={`/day/${nextDay}`}
              className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>Day {nextDay} →</span>
            </Link>
          ) : (
            <span className="text-xs text-text-muted">End of Challenge</span>
          )}
        </div>

        {/* Day Header Panel */}
        <section className="glass-panel p-6 space-y-4 border-accent/30 bg-gradient-to-b from-bg-secondary via-bg-secondary/90 to-bg-primary">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${config.badgeClass}`}>
                {config.badge}
              </span>
              <span className="text-xs font-mono text-text-muted">
                Day {day.day} of 60
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-bg-tertiary text-text-secondary text-[11px] font-mono">
                ⏱️ ~2 Hours
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[11px] font-mono font-bold">
                +100 XP
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
            {day.title}
          </h1>

          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
            {day.description}
          </p>

          <div className="pt-3 flex flex-wrap gap-2 border-t border-border/50">
            {["Web Development", "Public Proof", "Daily Commit", "ABTalks"].map((tag) => (
              <span key={tag} className="text-[10px] font-mono text-text-muted bg-bg-tertiary/60 px-2 py-0.5 rounded">
                #{tag}
              </span>
            ))}
          </div>
        </section>

        {/* Confirmed Streak Extension Celebration Banner */}
        {submitted && submissionData && (
          <section className="glass-panel p-6 border-emerald-500/40 bg-gradient-to-r from-emerald-950/30 to-bg-secondary text-center space-y-2 animate-scale-in">
            <div className="text-4xl animate-bounce">🔥</div>
            <h2 className="text-xl font-extrabold text-emerald-400">
              Streak Extended!
            </h2>
            <p className="text-xs text-text-secondary max-w-md mx-auto">
              Day {day.day} proof verified. Your streak is officially active and safe!
            </p>
            <p className="text-[11px] font-mono text-text-muted pt-1">
              Submitted: {new Date(submissionData.submittedAt).toLocaleString("en-IN")}
            </p>
          </section>
        )}

        {/* ACTIVE TODAY — SHOW SUBMISSION FORM */}
        {day.status === "today" && !submitted && (
          <section className="glass-panel p-6 border-accent/40">
            <SubmissionForm dayNumber={dayNumber} onSubmit={handleSubmit} />
          </section>
        )}

        {/* SUBMITTED / COMPLETED — SHOW CONFIRMED PROOF CARDS */}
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

        {/* MISSED DAY — SHOW GRACE TOKEN RECOVERY CTA */}
        {day.status === "missed" && !graceUsed && (
          <section className="animate-slide-up">
            {(student.graceTokensRemaining ?? 0) > 0 ? (
              <div className="glass-panel p-6 sm:p-8 border-warning/40 bg-gradient-to-br from-warning-subtle/30 via-bg-secondary to-bg-primary text-center space-y-4 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-warning/20 border border-warning/40 flex items-center justify-center text-3xl animate-pulse">
                  🛡️
                </div>

                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-1">
                    Save Your Streak with a Grace Token
                  </h3>
                  <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
                    Life happens! You missed Day {day.day}, but you have active grace tokens. Use one token now to recover your streak without losing momentum.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-tertiary border border-border text-xs text-text-muted font-mono">
                  <span>Tokens available:</span>
                  <span className="font-bold text-warning">
                    {student.graceTokensRemaining} of {student.totalGraceTokens ?? 2}
                  </span>
                </div>

                <div>
                  <button
                    id="use-grace-token"
                    onClick={handleUseGraceToken}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-xs uppercase tracking-wider hover:brightness-110 active:scale-98 transition-all shadow-[0_4px_20px_rgba(245,158,11,0.4)] cursor-pointer"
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
                  This challenge day has passed and no submission was made. Focus on today&apos;s active challenge to start your new streak!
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

        {/* LOCKED PENDING DAY */}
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
      </main>
    </>
  );
}
