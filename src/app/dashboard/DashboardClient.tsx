"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import StreakBadge from "@/components/StreakBadge";
import ProgressBar from "@/components/ProgressBar";
import CommitPreviewCard from "@/components/CommitPreviewCard";
import LinkedInPreviewCard from "@/components/LinkedInPreviewCard";

import mainData from "@/data/mockData.json";
import newStudentData from "@/data/mockData.newStudent.json";
import emptyProfileData from "@/data/mockData.emptyProfile.json";

import type { MockData, DayEntry } from "@/lib/types";

const dataSets: Record<string, MockData> = {
  normal: mainData as MockData,
  new: newStudentData as MockData,
  empty: emptyProfileData as MockData,
};

export default function DashboardClient() {
  const [activeDataset, setActiveDataset] = useState<string>("normal");

  const data = dataSets[activeDataset];
  const { student, days, submissions } = data;

  const todayDay = days.find((d: DayEntry) => d.status === "today");
  const missedDays = days.filter((d: DayEntry) => d.status === "missed");
  const completedDays = days.filter((d: DayEntry) => d.status === "completed");
  const currentDayNumber = todayDay?.day ?? 1;

  const recentSubmissions = [...submissions]
    .sort(
      (a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    )
    .slice(0, 3);

  // Empty state checks
  const hasTrack = student.track && student.track.length > 0;
  const hasDays = days.length > 0;
  const hasSubmissions = submissions.length > 0;
  const isNewStudent = student.streak === 0 && !hasSubmissions;

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-[var(--spacing-page)] pb-20">
        {/* Dataset Switcher (Dev Tool) */}
        <div className="mt-4 mb-6 flex gap-2 overflow-x-auto">
          {Object.keys(dataSets).map((key) => (
            <button
              key={key}
              onClick={() => setActiveDataset(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[var(--radius-full)] whitespace-nowrap transition-colors ${
                activeDataset === key
                  ? "bg-accent text-white"
                  : "bg-bg-secondary text-text-muted border border-border hover:text-text-secondary"
              }`}
            >
              {key === "normal"
                ? "Day 12 Student"
                : key === "new"
                ? "New Student (Day 1)"
                : "Empty Profile"}
            </button>
          ))}
        </div>

        {/* Greeting */}
        <section className="mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold text-text-primary mb-1">
            {isNewStudent && activeDataset === "new"
              ? `Welcome, ${student.name}! 👋`
              : activeDataset === "empty" && !hasTrack
              ? "Welcome to ABTalks!"
              : `Hey, ${student.name}!`}
          </h1>
          <p className="text-sm text-text-secondary">
            {activeDataset === "empty" && !hasDays
              ? "Complete your profile to get started with the 60-day challenge."
              : isNewStudent && activeDataset === "new"
              ? "Your 60-day journey begins today. Let's make your first commit!"
              : `Day ${currentDayNumber} of 60 • ${hasTrack ? student.track : "Pick a track to get started"}`}
          </p>
        </section>

        {/* Empty Profile State */}
        {activeDataset === "empty" && !hasDays ? (
          <section className="animate-slide-up">
            <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-8 text-center">
              <div className="text-4xl mb-4">🛠️</div>
              <h2 className="text-lg font-semibold text-text-primary mb-2">
                Set Up Your Profile
              </h2>
              <p className="text-sm text-text-secondary mb-6 max-w-sm mx-auto">
                Choose your track, add your GitHub username, and you&apos;ll be
                ready to start building. The challenge is waiting for you.
              </p>
              <button className="h-11 px-6 rounded-[var(--radius-md)] gradient-bg text-white font-semibold text-sm shadow-accent hover:shadow-elevated hover:brightness-110 active:scale-[0.98] transition-all">
                Complete Profile
              </button>
            </div>

            {/* Empty Streak */}
            <div className="mt-6 rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-6 flex flex-col items-center">
              <StreakBadge
                streak={0}
                graceTokensRemaining={student.graceTokensRemaining ?? 2}
                totalGraceTokens={student.totalGraceTokens ?? 2}
              />
              <p className="text-xs text-text-muted mt-3 text-center">
                Your streak will appear here once you submit your first challenge.
              </p>
            </div>
          </section>
        ) : (
          <>
            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Streak Section */}
              <section className="md:col-span-1 rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-6 flex flex-col items-center justify-center animate-slide-up">
                <StreakBadge
                  streak={student.streak ?? 0}
                  graceTokensRemaining={student.graceTokensRemaining ?? 0}
                  totalGraceTokens={student.totalGraceTokens ?? 2}
                />

                {/* Missed day alert */}
                {missedDays.length > 0 && (student.graceTokensRemaining ?? 0) > 0 && (
                  <div className="mt-4 w-full p-3 rounded-[var(--radius-md)] bg-warning-subtle border border-warning/20">
                    <p className="text-xs text-warning font-medium text-center">
                      You missed Day {missedDays[missedDays.length - 1].day}.{" "}
                      <Link
                        href={`/day/${missedDays[missedDays.length - 1].day}`}
                        className="underline hover:text-warning/80"
                      >
                        Use a grace token
                      </Link>{" "}
                      to save your streak.
                    </p>
                  </div>
                )}

                {/* New student encouragement */}
                {isNewStudent && (
                  <p className="mt-4 text-xs text-text-muted text-center">
                    Submit your first challenge to start your streak! 🔥
                  </p>
                )}
              </section>

              {/* Today's Task Card */}
              <section className="md:col-span-2 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                {todayDay ? (
                  <Link
                    href={`/day/${todayDay.day}`}
                    id="todays-challenge-card"
                    className="block rounded-[var(--radius-lg)] border border-accent/30 bg-accent-subtle p-5 md:p-6 card-hover group"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-[var(--radius-full)] bg-accent/20 text-accent text-xs font-semibold">
                        Today
                      </span>
                      <span className="text-xs text-text-muted">
                        Day {todayDay.day}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-light transition-colors">
                      {todayDay.title}
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4">
                      {todayDay.description}
                    </p>
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                      Start Today&apos;s Challenge
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </div>
                  </Link>
                ) : (
                  <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-6 text-center">
                    <div className="text-3xl mb-3">📅</div>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">
                      No Challenge Today
                    </h2>
                    <p className="text-sm text-text-secondary">
                      Check back soon for your next challenge.
                    </p>
                  </div>
                )}
              </section>
            </div>

            {/* Progress Bar */}
            {hasDays && (
              <section className="mt-5 rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <h3 className="text-sm font-semibold text-text-primary mb-4">
                  Challenge Progress
                </h3>
                <ProgressBar days={days as DayEntry[]} />
              </section>
            )}

            {/* Stats Grid */}
            <section className="mt-5 grid grid-cols-3 gap-3 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              {[
                {
                  label: "Completion",
                  value: `${student.completionPercent ?? 0}%`,
                  icon: "📊",
                },
                {
                  label: "Days Done",
                  value: `${completedDays.length}`,
                  icon: "✅",
                },
                {
                  label: "Best Streak",
                  value: `${student.longestStreak ?? 0}`,
                  icon: "🏆",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-4 text-center"
                >
                  <div className="text-lg mb-1">{stat.icon}</div>
                  <div className="text-xl font-bold text-text-primary tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-text-muted font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </section>

            {/* Day Grid (Mini Calendar) */}
            {hasDays && (
              <section className="mt-5 rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 animate-slide-up" style={{ animationDelay: "0.35s" }}>
                <h3 className="text-sm font-semibold text-text-primary mb-4">
                  60-Day Map
                </h3>
                <div className="grid grid-cols-10 gap-1.5">
                  {(days as DayEntry[]).map((day) => (
                    <Link
                      key={day.day}
                      href={`/day/${day.day}`}
                      title={`Day ${day.day}: ${day.title}`}
                      className={`aspect-square rounded-[4px] flex items-center justify-center text-[9px] font-medium transition-all hover:scale-110 ${
                        day.status === "completed"
                          ? "bg-success/80 text-white"
                          : day.status === "missed"
                          ? "bg-error/60 text-white"
                          : day.status === "today"
                          ? "bg-accent text-white ring-2 ring-accent/40"
                          : "bg-bg-tertiary text-text-muted hover:bg-bg-hover"
                      }`}
                    >
                      {day.day}
                    </Link>
                  ))}
                  {/* Remaining days (if days array < 60) */}
                  {Array.from({ length: Math.max(0, 60 - days.length) }).map(
                    (_, i) => (
                      <div
                        key={`empty-${i}`}
                        className="aspect-square rounded-[4px] bg-bg-tertiary/50 flex items-center justify-center text-[9px] text-text-muted/40"
                      >
                        {days.length + i + 1}
                      </div>
                    )
                  )}
                </div>
                <div className="flex items-center gap-4 mt-3 text-[10px] text-text-muted">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-success/80" />
                    <span>Done</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-error/60" />
                    <span>Missed</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-accent" />
                    <span>Today</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-bg-tertiary" />
                    <span>Upcoming</span>
                  </div>
                </div>
              </section>
            )}

            {/* Recent Activity */}
            {hasSubmissions && (
              <section className="mt-5 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                <h3 className="text-sm font-semibold text-text-primary mb-4">
                  Recent Submissions
                </h3>
                <div className="space-y-4">
                  {recentSubmissions.map((sub) => (
                    <div
                      key={sub.day}
                      className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Link
                          href={`/day/${sub.day}`}
                          className="text-sm font-semibold text-accent hover:text-accent-light transition-colors"
                        >
                          Day {sub.day}
                        </Link>
                        <span className="text-xs text-text-muted">
                          {new Date(sub.submittedAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <CommitPreviewCard preview={sub.commitPreview} />
                        <LinkedInPreviewCard preview={sub.linkedinPreview} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Empty Submissions State */}
            {!hasSubmissions && hasDays && (
              <section className="mt-5 rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-8 text-center animate-slide-up">
                <div className="text-3xl mb-3">📝</div>
                <h3 className="text-base font-semibold text-text-primary mb-2">
                  No Submissions Yet
                </h3>
                <p className="text-sm text-text-secondary max-w-sm mx-auto">
                  Complete your first challenge and submit your GitHub commit +
                  LinkedIn post to see your proof of work here.
                </p>
              </section>
            )}
          </>
        )}
      </main>
    </>
  );
}
