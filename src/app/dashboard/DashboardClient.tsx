"use client";

import { useState, useEffect } from "react";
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
  const [hoveredDay, setHoveredDay] = useState<DayEntry | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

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

  // XP calculation mock metric for student engagement
  const totalXp = completedDays.length * 100 + (student.streak ?? 0) * 20;

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 pb-24 space-y-8">
        {/* Dataset Switcher Banner */}
        <div className="glass-panel p-3 bg-bg-secondary/60 border border-border/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span className="text-xs font-semibold text-text-secondary">
              Interactive State Switcher:
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: "normal", label: "🔥 Day 12 Student" },
              { id: "new", label: "🌱 New Student (Day 1)" },
              { id: "empty", label: "⚙️ Empty Profile" },
            ].map((ds) => (
              <button
                key={ds.id}
                onClick={() => setActiveDataset(ds.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  activeDataset === ds.id
                    ? "bg-accent text-white shadow-[0_0_12px_rgba(124,58,237,0.5)] font-semibold"
                    : "bg-bg-tertiary text-text-muted hover:text-text-primary hover:bg-bg-hover"
                }`}
              >
                {ds.label}
              </button>
            ))}
          </div>
        </div>

        {/* Welcome Header */}
        <section className="animate-fade-in flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent-subtle border border-accent/20 text-[11px] font-semibold text-accent-light mb-2">
              <span>{student.college || "Indian College Network"}</span>
              <span>•</span>
              <span>{student.track || "Developer Track"}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              {isNewStudent && activeDataset === "new"
                ? `Welcome, ${student.name}! 👋`
                : activeDataset === "empty" && !hasTrack
                ? "Welcome to ABTalks 60-Day Challenge!"
                : `Welcome back, ${student.name}!`}
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-xl">
              {activeDataset === "empty" && !hasDays
                ? "Select your track and start building your public GitHub + LinkedIn proof."
                : isNewStudent && activeDataset === "new"
                ? "Day 1 of 60 starts today. Complete today's challenge to kick off your streak!"
                : `Day ${currentDayNumber} of 60 • Maintain your momentum and keep your streak alive!`}
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 bg-bg-secondary/80 p-2.5 rounded-2xl border border-border">
            <div className="w-10 h-10 rounded-xl bg-accent-subtle border border-accent/30 flex items-center justify-center font-bold text-accent-light text-xs font-mono">
              {student.avatarInitials || "ST"}
            </div>
            <div>
              <div className="text-xs font-bold text-text-primary">{student.name}</div>
              <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{totalXp} XP Earned</span>
              </div>
            </div>
          </div>
        </section>

        {/* EMPTY PROFILE STATE FALLBACK */}
        {activeDataset === "empty" && !hasDays ? (
          <section className="animate-slide-up space-y-6">
            <div className="glass-panel p-8 text-center border-accent/20 bg-gradient-to-b from-accent-subtle/20 to-bg-secondary">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center text-3xl">
                🚀
              </div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                Set Up Your Developer Profile
              </h2>
              <p className="text-sm text-text-secondary mb-6 max-w-md mx-auto">
                Pick your learning track (Full-Stack, Frontend, or Backend) to unlock your 60-day challenge curriculum.
              </p>
              <button className="btn-primary-gradient px-8 py-3 rounded-xl text-sm font-bold shadow-accent">
                Complete Setup & Launch Day 1 →
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* HERO GRID: TODAY'S CHALLENGE (VISUAL SPOTLIGHT) & STREAK CARD */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              
              {/* 1. TODAY'S CHALLENGE (PRIMARY VISUAL FOCUS) */}
              <section className="lg:col-span-2 glass-panel-interactive p-6 md:p-7 relative overflow-hidden border-accent/40 bg-gradient-to-br from-bg-secondary via-bg-tertiary/40 to-accent-subtle/30 flex flex-col justify-between group">
                {/* Glow Spotlight */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/15 rounded-full blur-3xl pointer-events-none group-hover:bg-accent/25 transition-all" />

                <div>
                  {/* Top Tags */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-bold shadow-[0_0_12px_rgba(124,58,237,0.5)]">
                        TODAY &bull; DAY {todayDay?.day ?? 12}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-bg-tertiary border border-border text-[11px] font-semibold text-text-secondary">
                        ⏱️ ~2 Hours
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] font-semibold text-amber-400">
                        ⚡ Intermediate
                      </span>
                    </div>

                    <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                      <span>+100 XP</span>
                    </span>
                  </div>

                  {/* Challenge Title & Body */}
                  <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 leading-snug group-hover:text-accent-light transition-colors">
                    {todayDay?.title ?? "Build a Kanban Task Board"}
                  </h2>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                    {todayDay?.description ??
                      "Create a drag-and-drop Kanban board with columns for To Do, In Progress, and Done using HTML Drag & Drop API."}
                  </p>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {["React", "HTML5 Drag API", "TypeScript", "Tailwind CSS"].map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-bg-tertiary/80 border border-border text-[11px] font-mono text-text-muted"
                      >
                        #{skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* VISUALLY DOMINANT PRIMARY CTA BUTTON */}
                <div className="pt-2 border-t border-border/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <Link
                    href={`/day/${todayDay?.day ?? 12}`}
                    id="todays-challenge-card"
                    className="btn-primary-gradient w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold tracking-wide flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(124,58,237,0.4)] group-hover:shadow-[0_0_35px_rgba(236,72,153,0.5)]"
                  >
                    <span>START TODAY&apos;S CHALLENGE</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>

                  <span className="text-[11px] text-text-muted text-center sm:text-right font-medium">
                    Submit GitHub Commit + LinkedIn Post to maintain streak
                  </span>
                </div>
              </section>

              {/* 3. CURRENT STREAK CARD */}
              <section className="lg:col-span-1 glass-panel p-6 flex flex-col items-center justify-between text-center relative overflow-hidden">
                <div className="w-full flex items-center justify-between mb-2">
                  <span className="text-xs font-bold tracking-wider uppercase text-text-muted">
                    Current Streak
                  </span>
                  <span className="text-xs text-amber-400 font-mono font-bold">
                    🔥 Best: {student.longestStreak}d
                  </span>
                </div>

                {/* Animated Streak Circle Badge */}
                <div className="my-2">
                  <StreakBadge
                    streak={student.streak ?? 0}
                    graceTokensRemaining={student.graceTokensRemaining ?? 0}
                    totalGraceTokens={student.totalGraceTokens ?? 2}
                  />
                </div>

                {/* Grace token alert if day missed */}
                {missedDays.length > 0 && (student.graceTokensRemaining ?? 0) > 0 ? (
                  <div className="w-full p-2.5 rounded-xl bg-warning-subtle border border-warning/30 text-xs text-warning text-center animate-pulse">
                    <span>Missed Day {missedDays[missedDays.length - 1].day}! </span>
                    <Link
                      href={`/day/${missedDays[missedDays.length - 1].day}`}
                      className="underline font-bold hover:text-white"
                    >
                      Use Grace Token
                    </Link>
                  </div>
                ) : (
                  <p className="text-[11px] text-text-muted">
                    Keep your daily streak going to unlock milestone achievements!
                  </p>
                )}
              </section>
            </div>

            {/* 4. PROGRESS BAR */}
            {hasDays && (
              <section className="glass-panel p-6 animate-slide-up">
                <ProgressBar days={days as DayEntry[]} />
              </section>
            )}

            {/* 6. STATISTICS CARDS */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up">
              {[
                {
                  label: "Overall Completion",
                  value: `${student.completionPercent ?? 0}%`,
                  sub: `${completedDays.length} of 60 days`,
                  icon: "📊",
                  color: "border-purple-500/30 text-purple-400",
                },
                {
                  label: "Days Completed",
                  value: `${completedDays.length}`,
                  sub: "Public commits pushed",
                  icon: "✅",
                  color: "border-emerald-500/30 text-emerald-400",
                },
                {
                  label: "Best Streak",
                  value: `${student.longestStreak ?? 0} Days`,
                  sub: "Consecutive building",
                  icon: "🔥",
                  color: "border-orange-500/30 text-orange-400",
                },
                {
                  label: "Total XP Earned",
                  value: `${totalXp}`,
                  sub: "Student Points",
                  icon: "⚡",
                  color: "border-pink-500/30 text-pink-400",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel p-4 flex flex-col justify-between hover:border-border-accent transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl">{stat.icon}</span>
                    <span className="text-[10px] font-mono text-text-muted uppercase">{stat.label}</span>
                  </div>
                  <div className={`text-2xl font-black tabular-nums tracking-tight ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-text-muted mt-1 font-medium">{stat.sub}</div>
                </div>
              ))}
            </section>

            {/* 5. 60-DAY INTERACTIVE MAP (CALENDAR GRID WITH TOOLTIPS) */}
            {hasDays && (
              <section className="glass-panel p-6 space-y-4 animate-slide-up relative">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
                      <span>🗓️ 60-Day Challenge Map</span>
                      <span className="text-xs font-normal text-text-muted">Hover any day for details</span>
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-medium text-text-muted">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Done
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-rose-500" /> Missed
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-accent ring-2 ring-accent/50 animate-pulse" /> Today
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-bg-tertiary" /> Pending
                    </span>
                  </div>
                </div>

                {/* 60 Tile Grid */}
                <div className="grid grid-cols-10 sm:grid-cols-12 md:grid-cols-15 gap-2 pt-2">
                  {(days as DayEntry[]).map((d) => {
                    const isCompleted = d.status === "completed";
                    const isMissed = d.status === "missed";
                    const isToday = d.status === "today";

                    return (
                      <Link
                        key={d.day}
                        href={`/day/${d.day}`}
                        onMouseEnter={(e) => {
                          setHoveredDay(d);
                          const rect = e.currentTarget.getBoundingClientRect();
                          setTooltipPos({ x: rect.left, y: rect.top - 70 });
                        }}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono font-bold transition-all transform hover:scale-125 hover:z-20 ${
                          isCompleted
                            ? "bg-emerald-500/80 text-white shadow-[0_0_8px_rgba(16,185,129,0.4)] border border-emerald-400/50"
                            : isMissed
                            ? "bg-rose-600/80 text-white shadow-[0_0_8px_rgba(239,68,68,0.4)] border border-rose-500/50"
                            : isToday
                            ? "bg-gradient-to-tr from-accent to-pink-500 text-white ring-2 ring-accent/60 shadow-[0_0_15px_rgba(124,58,237,0.7)] animate-pulse"
                            : "bg-bg-tertiary text-text-muted hover:bg-bg-hover border border-border/50"
                        }`}
                      >
                        {d.day}
                      </Link>
                    );
                  })}
                </div>

                {/* Hover Tooltip Overlay */}
                {hoveredDay && (
                  <div
                    className="fixed z-50 pointer-events-none glass-panel p-3 border-accent/40 bg-bg-primary/95 text-xs shadow-2xl max-w-xs animate-scale-in"
                    style={{
                      left: `${Math.min(window.innerWidth - 240, Math.max(10, tooltipPos.x - 80))}px`,
                      top: `${Math.max(10, tooltipPos.y)}px`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-accent-light">Day {hoveredDay.day}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] uppercase font-bold ${
                          hoveredDay.status === "completed"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : hoveredDay.status === "missed"
                            ? "bg-rose-500/20 text-rose-400"
                            : hoveredDay.status === "today"
                            ? "bg-accent/20 text-accent-light"
                            : "bg-bg-tertiary text-text-muted"
                        }`}
                      >
                        {hoveredDay.status}
                      </span>
                    </div>
                    <div className="font-semibold text-text-primary line-clamp-1 mb-1">
                      {hoveredDay.title}
                    </div>
                    <div className="text-[11px] text-text-muted line-clamp-2 leading-tight">
                      {hoveredDay.description}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* 7. RECENT ACTIVITY & SUBMISSIONS */}
            {hasSubmissions && (
              <section className="space-y-4 animate-slide-up">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
                    <span>📈 Recent Confirmed Activity</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-mono">
                      {submissions.length} Submissions Total
                    </span>
                  </h3>
                </div>

                <div className="space-y-4">
                  {recentSubmissions.map((sub) => (
                    <div
                      key={sub.day}
                      className="glass-panel p-5 space-y-3 hover:border-border-accent transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={`/day/${sub.day}`}
                          className="text-xs font-bold text-accent-light hover:underline flex items-center gap-1.5"
                        >
                          <span>Day {sub.day} Submission</span>
                          <span>→</span>
                        </Link>
                        <span className="text-[11px] font-mono text-text-muted">
                          {new Date(sub.submittedAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <CommitPreviewCard preview={sub.commitPreview} />
                        <LinkedInPreviewCard preview={sub.linkedinPreview} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </>
  );
}
