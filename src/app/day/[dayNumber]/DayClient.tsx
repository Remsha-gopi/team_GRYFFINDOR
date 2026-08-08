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

  // Invalid day
  if (!day) {
    return (
      <>
        <Navbar />
        <main className="flex-1 max-w-5xl mx-auto w-full px-[var(--spacing-page)] py-16">
          <div className="text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">
              Day {dayNumber} Not Found
            </h1>
            <p className="text-sm text-text-secondary mb-6">
              This day doesn&apos;t exist in the challenge. Days range from 1 to 60.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] gradient-bg text-white font-semibold text-sm"
            >
              Back to Dashboard
            </Link>
          </div>
        </main>
      </>
    );
  }

  const statusConfig = {
    completed: {
      badge: "Completed",
      badgeClass: "bg-success/20 text-success",
      icon: "✅",
    },
    missed: {
      badge: "Missed",
      badgeClass: "bg-error/20 text-error",
      icon: "❌",
    },
    today: {
      badge: "Today",
      badgeClass: "bg-accent/20 text-accent",
      icon: "🎯",
    },
    pending: {
      badge: "Upcoming",
      badgeClass: "bg-bg-tertiary text-text-muted",
      icon: "🔒",
    },
  };

  const config = statusConfig[day.status];

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto w-full px-[var(--spacing-page)] pb-20">
        {/* Day Navigation */}
        <div className="flex items-center justify-between mt-4 mb-6">
          {prevDay ? (
            <Link
              href={`/day/${prevDay}`}
              className="flex items-center gap-1.5 h-10 px-3 rounded-[var(--radius-md)] text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Day {prevDay}
            </Link>
          ) : (
            <div />
          )}
          <Link
            href="/dashboard"
            className="text-xs text-text-muted hover:text-text-secondary transition-colors"
          >
            Dashboard
          </Link>
          {nextDay ? (
            <Link
              href={`/day/${nextDay}`}
              className="flex items-center gap-1.5 h-10 px-3 rounded-[var(--radius-md)] text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
            >
              Day {nextDay}
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>

        {/* Day Header */}
        <section className="mb-6 animate-fade-in">
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`px-2.5 py-1 rounded-[var(--radius-full)] text-xs font-semibold ${config.badgeClass}`}
            >
              {config.badge}
            </span>
            <span className="text-xs text-text-muted">
              Day {day.day} of 60
            </span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-3">
            {day.title}
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            {day.description}
          </p>
        </section>

        {/* Streak info for submitted state */}
        {submitted && submissionData && (
          <section className="mb-6 animate-streak-pop">
            <div className="rounded-[var(--radius-lg)] border border-success/30 bg-success-subtle p-5 text-center">
              <div className="text-3xl mb-2">🔥</div>
              <h2 className="text-lg font-bold text-success mb-1">
                Streak Extended!
              </h2>
              <p className="text-sm text-text-secondary mb-2">
                {day.status === "today"
                  ? `Day ${day.day} complete. Your streak is now ${student.streak + 1} days!`
                  : `Day ${day.day} was submitted successfully.`}
              </p>
              <p className="text-xs text-text-muted">
                Submitted on{" "}
                {new Date(submissionData.submittedAt).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )}
              </p>
            </div>
          </section>
        )}

        {/* Content Based on Day Status */}

        {/* TODAY — Show submission form or submitted proof */}
        {day.status === "today" && !submitted && (
          <section className="animate-slide-up">
            <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 md:p-6">
              <SubmissionForm dayNumber={dayNumber} onSubmit={handleSubmit} />
            </div>
          </section>
        )}

        {/* COMPLETED or SUBMITTED — Show proof cards */}
        {(submitted || day.status === "completed") && submissionData && (
          <section className="space-y-4 animate-slide-up">
            <h3 className="text-sm font-semibold text-text-primary">
              Proof of Work
            </h3>
            <CommitPreviewCard preview={submissionData.commitPreview} />
            <LinkedInPreviewCard preview={submissionData.linkedinPreview} />
          </section>
        )}

        {/* MISSED — Show grace token CTA or closed state */}
        {day.status === "missed" && !graceUsed && (
          <section className="animate-slide-up">
            {(student.graceTokensRemaining ?? 0) > 0 ? (
              <div className="rounded-[var(--radius-lg)] border border-warning/30 bg-warning-subtle p-5 md:p-6">
                <div className="text-center">
                  <div className="text-3xl mb-3">🛡️</div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Save Your Streak
                  </h3>
                  <p className="text-sm text-text-secondary mb-1">
                    You missed Day {day.day}, but your streak doesn&apos;t have to end.
                  </p>
                  <p className="text-sm text-text-secondary mb-5">
                    Use a grace token to keep your {student.streak}-day streak alive.
                    Life happens — that&apos;s what tokens are for.
                  </p>

                  {/* Token Indicator */}
                  <div className="flex items-center justify-center gap-2 mb-5">
                    <div className="flex gap-1.5">
                      {Array.from({
                        length: student.totalGraceTokens ?? 2,
                      }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-full ${
                            i < (student.graceTokensRemaining ?? 0)
                              ? "bg-warning shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                              : "bg-bg-tertiary border border-border"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-text-secondary">
                      {student.graceTokensRemaining} of{" "}
                      {student.totalGraceTokens ?? 2} tokens remaining
                    </span>
                  </div>

                  <button
                    id="use-grace-token"
                    onClick={handleUseGraceToken}
                    className="h-12 px-6 rounded-[var(--radius-md)] bg-warning text-black font-semibold text-sm hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_14px_rgba(245,158,11,0.3)]"
                  >
                    Use Grace Token — Save Streak 🛡️
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 md:p-6 text-center">
                <div className="text-3xl mb-3">📅</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Day Closed
                </h3>
                <p className="text-sm text-text-secondary mb-1">
                  This day has passed and no submission was made.
                </p>
                <p className="text-sm text-text-secondary">
                  You&apos;ve used all your grace tokens, but don&apos;t let this stop you.
                  The best time to continue is now — your next streak starts
                  today.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Grace token used successfully */}
        {day.status === "missed" && graceUsed && (
          <section className="animate-streak-pop">
            <div className="rounded-[var(--radius-lg)] border border-success/30 bg-success-subtle p-5 text-center mb-6">
              <div className="text-3xl mb-2">🛡️✨</div>
              <h3 className="text-lg font-bold text-success mb-1">
                Streak Saved!
              </h3>
              <p className="text-sm text-text-secondary">
                Grace token used. Your {student.streak}-day streak continues!
                You have {Math.max(0, (student.graceTokensRemaining ?? 1) - 1)}{" "}
                {Math.max(0, (student.graceTokensRemaining ?? 1) - 1) === 1
                  ? "token"
                  : "tokens"}{" "}
                remaining.
              </p>
            </div>

            {/* Show submission form after grace token */}
            <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 md:p-6">
              <SubmissionForm dayNumber={dayNumber} onSubmit={handleSubmit} />
            </div>
          </section>
        )}

        {/* PENDING — Locked state */}
        {day.status === "pending" && (
          <section className="animate-slide-up">
            <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 md:p-6 text-center">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Challenge Not Yet Available
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                This challenge unlocks on Day {day.day}. Focus on today&apos;s
                challenge and come back when it&apos;s time!
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] gradient-bg text-white font-semibold text-sm shadow-accent hover:shadow-elevated hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Go to Dashboard
              </Link>
            </div>
          </section>
        )}

        {/* Day Navigation (Bottom) */}
        <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
          {prevDay ? (
            <Link
              href={`/day/${prevDay}`}
              className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Day {prevDay}
            </Link>
          ) : (
            <div />
          )}
          {nextDay ? (
            <Link
              href={`/day/${nextDay}`}
              className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Day {nextDay}
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </main>
    </>
  );
}
