"use client";

import { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import StreakBadge from "@/components/StreakBadge";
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
  const currentDayNumber = todayDay?.day ?? 12;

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

  // Completion calculation
  const completedCount = completedDays.length;
  const totalDays = 60;
  const progressPercent = Math.round((completedCount / totalDays) * 100);

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto pb-24">
        
        {/* TOP GREETING ROW + DATASET SWITCHER + QUOTE CARD */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary flex items-center gap-2">
              <span>Hey, {student.name}!</span>
              <span>👋</span>
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Day {currentDayNumber} of 60 &bull; {hasTrack ? student.track : "Pick a Track"}
            </p>

            {/* Interactive State Switcher Pills */}
            <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
              {[
                { id: "normal", label: "Day 12 Student" },
                { id: "new", label: "New Student (Day 1)" },
                { id: "empty", label: "Empty Profile" },
              ].map((ds) => (
                <button
                  key={ds.id}
                  onClick={() => setActiveDataset(ds.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    activeDataset === ds.id
                      ? "bg-accent text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                      : "bg-bg-secondary text-text-muted hover:text-text-primary hover:bg-bg-tertiary"
                  }`}
                >
                  {ds.label}
                </button>
              ))}
              <span className="text-xs text-text-muted px-1">+</span>
            </div>
          </div>

          {/* Right Motivation Quote Card (Matching Screenshot) */}
          <div className="glass-panel p-3.5 px-5 border-accent/20 bg-gradient-to-r from-bg-secondary via-bg-tertiary/60 to-accent-subtle/20 flex items-center gap-4 max-w-md">
            <div className="w-9 h-9 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent-light text-lg">
              “
            </div>
            <div className="flex-1">
              <p className="text-xs text-text-secondary italic font-medium">
                &ldquo;Small progress every day leads to big results.&rdquo;
              </p>
            </div>
            {/* Waveform Graphic */}
            <svg className="w-16 h-8 text-accent/40" viewBox="0 0 100 40" fill="none">
              <path d="M0 30 Q 25 5, 50 20 T 100 10" stroke="currentColor" strokeWidth="2.5" fill="none" />
            </svg>
          </div>
        </div>

        {/* 3-CARD MAIN ROW MATCHING SCREENSHOT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* CARD 1: YOUR STREAK (3 cols) */}
          <div className="lg:col-span-3 glass-panel p-5 flex flex-col items-center justify-between relative overflow-hidden">
            <div className="w-full flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                <span>Your Streak</span>
                <span className="text-text-muted text-[10px]">ℹ️</span>
              </div>
              <button className="text-text-muted hover:text-text-primary text-xs">•••</button>
            </div>

            {/* Neon Fire Ring Component */}
            <div className="my-3">
              <StreakBadge
                streak={student.streak ?? 0}
                graceTokensRemaining={student.graceTokensRemaining ?? 0}
                totalGraceTokens={student.totalGraceTokens ?? 2}
              />
            </div>

            {/* Missed Day Banner inside Card (Matching Screenshot) */}
            {missedDays.length > 0 && (student.graceTokensRemaining ?? 0) > 0 ? (
              <div className="w-full p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-400">
                  <span>💥</span>
                  <span>You missed Day {missedDays[missedDays.length - 1].day}.</span>
                </div>
                <p className="text-[10px] text-text-muted">
                  Use a grace token to save your streak.
                </p>
                <Link
                  href={`/day/${missedDays[missedDays.length - 1].day}`}
                  className="block w-full py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/50 text-amber-300 font-bold text-xs hover:bg-amber-500 hover:text-black transition-all"
                >
                  Use Grace Token
                </Link>
              </div>
            ) : (
              <div className="text-[11px] text-text-muted text-center pt-2">
                🔥 Complete today&apos;s build to extend your streak!
              </div>
            )}
          </div>

          {/* CARD 2: TODAY'S CHALLENGE SPOTLIGHT (6 cols) */}
          <div className="lg:col-span-6 glass-panel p-6 border-accent/40 bg-gradient-to-br from-bg-secondary via-bg-tertiary/50 to-accent-subtle/30 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Top Badges */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-accent text-white font-bold text-xs shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    Today
                  </span>
                  <span className="text-xs font-mono font-bold text-text-muted">
                    Day {todayDay?.day ?? 12}
                  </span>
                </div>

                <button className="text-text-muted hover:text-amber-400 text-sm">⭐</button>
              </div>

              {/* Title & Body */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="md:col-span-2 space-y-2">
                  <h2 className="text-xl font-extrabold text-text-primary tracking-tight group-hover:text-accent-light transition-colors">
                    {todayDay?.title ?? "Build a Kanban Task Board"}
                  </h2>
                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                    {todayDay?.description ??
                      "Create a drag-and-drop Kanban board with three columns: To Do, In Progress, Done. Each task card should show title, priority badge, and assignee."}
                  </p>
                </div>

                {/* 3D Illustration Graphic Mockup */}
                <div className="hidden md:flex justify-center items-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-accent-dark to-secondary-pink p-2 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform">
                    <div className="w-full h-full rounded-xl bg-bg-primary/90 p-2 text-[8px] font-mono space-y-1">
                      <div className="h-2 w-12 bg-accent/60 rounded" />
                      <div className="h-3 w-full bg-bg-tertiary rounded" />
                      <div className="h-3 w-3/4 bg-bg-tertiary rounded" />
                      <div className="h-2 w-8 bg-secondary-pink/60 rounded" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Meta Pill Row (Time, Difficulty, Skills) */}
              <div className="grid grid-cols-3 gap-2 my-5">
                <div className="p-2 rounded-xl bg-bg-primary/60 border border-border flex items-center gap-2">
                  <span className="text-sm">⏱️</span>
                  <div>
                    <div className="text-[9px] text-text-muted uppercase">Estimated Time</div>
                    <div className="text-xs font-bold text-text-primary">3 - 4 hrs</div>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-bg-primary/60 border border-border flex items-center gap-2">
                  <span className="text-sm">📊</span>
                  <div>
                    <div className="text-[9px] text-text-muted uppercase">Difficulty</div>
                    <div className="text-xs font-bold text-accent-light">Medium</div>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-bg-primary/60 border border-border flex items-center gap-2">
                  <span className="text-sm">&lt;/&gt;</span>
                  <div>
                    <div className="text-[9px] text-text-muted uppercase">Skills</div>
                    <div className="text-xs font-bold text-text-primary">HTML, CSS, JS</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Link
                href={`/day/${todayDay?.day ?? 12}`}
                id="todays-challenge-card"
                className="btn-primary-gradient w-full sm:flex-1 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(139,92,246,0.5)]"
              >
                <span>Start Today&apos;s Challenge</span>
                <span>→</span>
              </Link>

              <Link
                href={`/day/${todayDay?.day ?? 12}`}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-border bg-bg-secondary hover:bg-bg-tertiary text-xs font-bold text-text-secondary hover:text-text-primary transition-colors flex items-center justify-center gap-1.5"
              >
                <span>📄</span>
                <span>View Brief</span>
              </Link>
            </div>
          </div>

          {/* CARD 3: 60-DAY JOURNEY GRID (3 cols) */}
          <div className="lg:col-span-3 glass-panel p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-text-primary">60-Day Journey</span>
              <button className="text-text-muted text-xs">•••</button>
            </div>

            {/* 60 Numbered Day Circles */}
            <div className="grid grid-cols-7 gap-1.5 my-2">
              {days.slice(0, 35).map((d) => {
                const isDone = d.status === "completed";
                const isMissed = d.status === "missed";
                const isToday = d.status === "today";

                return (
                  <Link
                    key={d.day}
                    href={`/day/${d.day}`}
                    onMouseEnter={(e) => {
                      setHoveredDay(d);
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltipPos({ x: rect.left, y: rect.top - 60 });
                    }}
                    onMouseLeave={() => setHoveredDay(null)}
                    className={`aspect-square rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-transform hover:scale-125 ${
                      isDone
                        ? "bg-emerald-500 text-white shadow-[0_0_6px_rgba(16,185,129,0.5)]"
                        : isMissed
                        ? "bg-rose-500 text-white shadow-[0_0_6px_rgba(239,68,68,0.5)]"
                        : isToday
                        ? "bg-accent text-white ring-2 ring-accent/60 animate-pulse shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                        : "bg-bg-tertiary text-text-muted hover:bg-bg-hover"
                    }`}
                  >
                    {d.day}
                  </Link>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-between text-[10px] text-text-muted font-medium pt-2 border-t border-border/50">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Completed
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> Missed
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-bg-tertiary" /> Upcoming
              </span>
            </div>
          </div>
        </div>

        {/* CHALLENGE PROGRESS ROW (WITH GLOWING NEON ORB) */}
        <section className="glass-panel p-5 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-text-primary">Challenge Progress</span>
              <span className="text-text-muted text-[10px]">ℹ️</span>
            </div>

            <button className="px-3 py-1 rounded-lg bg-bg-tertiary border border-border text-xs font-bold text-text-secondary hover:text-text-primary flex items-center gap-1.5">
              <span>📊</span>
              <span>View Analytics</span>
            </button>
          </div>

          {/* Progress Line Track with Neon Orb */}
          <div className="relative w-full h-3 bg-bg-primary rounded-full overflow-hidden flex border border-border/60">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-accent to-pink-500 transition-all duration-1000 ease-out relative"
              style={{ width: `${progressPercent}%` }}
            >
              {/* Bright Neon Orb at the end of progress */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-[0_0_15px_#FFFFFF,0_0_25px_#EC4899] animate-pulse" />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono font-semibold text-text-muted">
            <span>Day 1</span>
            <span className="text-text-primary font-bold">{completedCount} of 60 completed</span>
            <span>Day 60</span>
          </div>
        </section>

        {/* 4 STAT GAUGES GRID (MATCHING SCREENSHOT) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* STAT 1: COMPLETION */}
          <div className="glass-panel p-4 flex items-center gap-4">
            {/* Neon Circular Gauge */}
            <div className="relative w-14 h-14 rounded-full bg-bg-primary border-2 border-accent flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              <span className="text-lg text-accent-light">📊</span>
            </div>
            <div>
              <div className="text-2xl font-black text-text-primary font-mono">{progressPercent}%</div>
              <div className="text-xs font-bold text-text-secondary">Completion</div>
              <div className="text-[10px] text-accent-light font-medium mt-0.5">Keep pushing forward! 💪</div>
            </div>
          </div>

          {/* STAT 2: DAYS DONE */}
          <div className="glass-panel p-4 flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-full bg-bg-primary border-2 border-emerald-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <span className="text-lg text-emerald-400">✅</span>
            </div>
            <div>
              <div className="text-2xl font-black text-text-primary font-mono">{completedCount}</div>
              <div className="text-xs font-bold text-text-secondary">Days Done</div>
              <div className="text-[10px] text-emerald-400 font-medium mt-0.5">Great consistency! 🎉</div>
            </div>
          </div>

          {/* STAT 3: BEST STREAK */}
          <div className="glass-panel p-4 flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-full bg-bg-primary border-2 border-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <span className="text-lg text-amber-400">🏆</span>
            </div>
            <div>
              <div className="text-2xl font-black text-text-primary font-mono">{student.longestStreak}</div>
              <div className="text-xs font-bold text-text-secondary">Best Streak</div>
              <div className="text-[10px] text-amber-400 font-medium mt-0.5">Keep breaking records! 🔥</div>
            </div>
          </div>

          {/* STAT 4: XP POINTS */}
          <div className="glass-panel p-4 flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-full bg-bg-primary border-2 border-pink-500 flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.3)]">
              <span className="text-lg text-pink-400">⚡</span>
            </div>
            <div>
              <div className="text-2xl font-black text-text-primary font-mono">120</div>
              <div className="text-xs font-bold text-text-secondary">XP Points</div>
              <div className="text-[10px] text-pink-400 font-medium mt-0.5">Next reward at 150 XP</div>
            </div>
          </div>
        </section>

        {/* BOTTOM ROW: TODAY'S ACTIVITY TIMELINE & LEADERBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* TODAY'S ACTIVITY TIMELINE (8 cols) */}
          <div className="lg:col-span-8 glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-text-primary">Today&apos;s Activity</h3>
              <button className="text-text-muted text-xs">•••</button>
            </div>

            {/* Horizontal Timeline Connector */}
            <div className="grid grid-cols-4 gap-2 pt-4 relative">
              {/* Connector line */}
              <div className="absolute top-8 left-6 right-6 h-1 bg-gradient-to-r from-accent via-secondary-pink to-accent" />

              {[
                { title: "Challenge Started", time: "10:30 AM", icon: "✓", active: true },
                { title: "Code Commit", time: "11:45 AM", icon: "</>", active: true },
                { title: "LinkedIn Post", time: "01:20 PM", icon: "in", active: true },
                { title: "Progress Update", time: "02:10 PM", icon: "🎯", active: false },
              ].map((step, idx) => (
                <div key={idx} className="relative flex flex-col items-center text-center space-y-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-mono z-10 ${
                      step.active
                        ? "bg-accent text-white shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                        : "bg-bg-tertiary text-text-muted border border-border"
                    }`}
                  >
                    {step.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-text-primary leading-tight">{step.title}</div>
                    <div className="text-[10px] text-text-muted font-mono mt-0.5">{step.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LEADERBOARD (4 cols) */}
          <div className="lg:col-span-4 glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-text-primary">Leaderboard</h3>
              <Link href="/dashboard" className="text-xs font-bold text-accent-light hover:underline">
                View All &gt;
              </Link>
            </div>

            <div className="space-y-3">
              {[
                { rank: 1, name: "Rohit Sharma", streak: "48 days", crown: true, percent: 80 },
                { rank: 2, name: "Priya Verma", streak: "45 days", crown: false, percent: 75 },
              ].map((user) => (
                <div key={user.rank} className="flex items-center justify-between gap-3 p-2 rounded-xl bg-bg-tertiary/50 border border-border">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold font-mono text-text-muted">{user.rank}</span>
                    <div className="w-7 h-7 rounded-full bg-accent/30 flex items-center justify-center text-xs font-bold text-accent-light">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-text-primary flex items-center gap-1">
                        <span>{user.name}</span>
                        {user.crown && <span>👑</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: `${user.percent}%` }} />
                    </div>
                    <span className="text-[11px] font-mono text-text-muted font-bold">{user.streak}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hover Tooltip Overlay for 60-Day Grid */}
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

      </div>
    </AppLayout>
  );
}
