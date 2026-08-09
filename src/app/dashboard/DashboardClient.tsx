"use client";

import { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import StreakBadge from "@/components/StreakBadge";
import CommitPreviewCard from "@/components/CommitPreviewCard";
import LinkedInPreviewCard from "@/components/LinkedInPreviewCard";
import { useAuth } from "@/context/AuthContext";

import mainData from "@/data/mockData.json";
import type { MockData, DayEntry, Domain } from "@/lib/types";
import { getDomainTask, getCurriculumTask } from "@/lib/helpers";

const mockData = mainData as unknown as MockData;

export default function DashboardClient() {
  const { user } = useAuth();
  const [hoveredDay, setHoveredDay] = useState<{
    day: number;
    title: string;
    description: string;
    status: string;
  } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Use signed-in user state or fallback to default Arjun Mehta state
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
  const currentDayNumber = currentUser.currentDay ?? 1;
  const curriculumTask = getCurriculumTask(domain, currentDayNumber) || getDomainTask(domain, currentDayNumber);

  const { days, submissions } = mockData;

  const journeyDays = Array.from({ length: 60 }, (_, index) => {
    const dayNum = index + 1;
    const isCompleted = currentUser.completedDays?.includes(dayNum);
    const mockDay = days.find((d: DayEntry) => d.day === dayNum);
    const isMissed = mockDay ? mockDay.status === "missed" && !isCompleted : false;
    const isToday = dayNum === currentDayNumber;

    let status: "completed" | "missed" | "today" | "pending" = "pending";
    if (isCompleted) status = "completed";
    else if (isToday) status = "today";
    else if (isMissed) status = "missed";

    const task = getCurriculumTask(domain, dayNum);

    return {
      day: dayNum,
      title: task?.title || `Day ${dayNum} Challenge`,
      description: task?.brief || "Task details coming soon",
      status,
    };
  });

  const missedDays = days.filter((d: DayEntry) => d.status === "missed");
  const completedDaysCount = currentUser.completedDays ? currentUser.completedDays.length : 0;

  const recentSubmissions = [...submissions]
    .sort(
      (a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    )
    .slice(0, 3);

  // Check if user has completed all 60 days
  const isFullyCompleted = (currentUser.completedDays?.length === 60) || (currentUser.currentDay === 60 && currentUser.completedDays?.length === 60);

  // Empty state checks
  const isNewStudent = (currentUser.streak ?? 0) === 0 && completedDaysCount === 0;

  // XP calculation
  const totalXp = completedDaysCount * 100 + (currentUser.streak ?? 0) * 20;
  const totalDays = 60;
  const progressPercent = Math.round((completedDaysCount / totalDays) * 100);

  return (
    <AppLayout>
      <div className="p-3.5 sm:p-6 space-y-4 sm:space-y-6 max-w-7xl mx-auto pb-24">
        
        {/* TOP GREETING ROW */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary flex items-center gap-2 tracking-tight">
              <span>Hey, {currentUser.name}!</span>
              <span>👋</span>
            </h1>
            <p className="text-xs text-text-secondary mt-1 font-medium flex items-center gap-1.5 flex-wrap">
              <span>Day {currentDayNumber} of 60</span>
              <span className="text-text-muted">&bull;</span>
              <span className="text-streak-fire font-bold flex items-center gap-1">
                <span>🔥</span>
                <span>{currentUser.streak ?? 0} day streak</span>
              </span>
            </p>
          </div>
        </div>

        {/* 3-CARD MAIN ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 items-stretch">

          {/* CARD 1: TODAY'S MISSION SPOTLIGHT (ORDER-1 ON MOBILE, ORDER-2 ON DESKTOP) */}
          <div className="order-1 lg:order-2 lg:col-span-6 glass-panel p-4 sm:p-6 border-accent/40 bg-gradient-to-br from-bg-secondary via-bg-tertiary/50 to-accent-subtle/30 flex flex-col justify-between relative overflow-hidden rounded-2xl shadow-xl">
            <div>
              {/* Top Tag */}
              <div className="flex items-center justify-between mb-2.5 gap-2 flex-wrap">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-accent-light font-mono">
                  {isFullyCompleted ? "CHALLENGE COMPLETE" : "TODAY'S MISSION"} &bull; DAY {currentDayNumber}
                </div>
                <button className="text-text-muted hover:text-amber-400 text-sm min-h-[36px] min-w-[36px] flex items-center justify-center">⭐</button>
              </div>

              {/* TITLE & DESCRIPTION */}
              <div className="space-y-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-text-primary tracking-tight leading-snug">
                  {isFullyCompleted ? "60-Day Challenge Completed!" : curriculumTask.title}
                </h2>
                <p className="text-xs text-text-secondary font-medium leading-relaxed">
                  {"brief" in curriculumTask ? curriculumTask.brief : curriculumTask.description}
                </p>
                <div className="text-xs font-semibold text-accent-light pt-0.5">
                  {domain} Track
                </div>
              </div>

              {/* Meta details */}
              <div className="flex items-center gap-3 text-[11px] text-text-muted font-medium py-3 border-y border-border/50 my-3">
                <span>⏱️ {"timeEstimate" in curriculumTask ? curriculumTask.timeEstimate : curriculumTask.estimatedTime}</span>
                <span>&bull;</span>
                <span>📊 {currentDayNumber <= 15 ? "Easy" : currentDayNumber <= 40 ? "Medium" : "Hard"}</span>
                <span>&bull;</span>
                <span>⚡ 100 XP</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href={isFullyCompleted ? "/certificate" : `/day/${currentDayNumber}`}
                id="todays-challenge-card"
                className={`w-full min-h-[48px] rounded-2xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(139,92,246,0.4)] cursor-pointer transition-all ${
                  isFullyCompleted
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:brightness-110"
                    : "btn-primary-gradient"
                }`}
              >
                <span>{isFullyCompleted ? "Collect Certificate 🎉" : "Start today's mission"}</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* CARD 2: YOUR STREAK & NOTICES (ORDER-2 ON MOBILE, ORDER-1 ON DESKTOP) */}
          <div className="order-2 lg:order-1 lg:col-span-3 glass-panel p-4 sm:p-5 flex flex-col items-center justify-between relative overflow-hidden rounded-2xl">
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
                streak={currentUser.streak ?? 0}
                graceTokensRemaining={currentUser.graceTokensRemaining ?? 0}
                totalGraceTokens={currentUser.totalGraceTokens ?? 2}
              />
            </div>

            {/* Missed Day Banner / New Student Banner / Completed Banner */}
            {isFullyCompleted ? (
              <div className="w-full p-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-center space-y-1">
                <div className="text-xs font-extrabold text-amber-300">🏆 60-Day Challenge Mastered!</div>
                <p className="text-[10px] text-amber-200/80">
                  Perfect 60-day streak achieved! Claim your certificate.
                </p>
              </div>
            ) : isNewStudent ? (
              <div className="w-full p-3 rounded-xl bg-accent-subtle/50 border border-accent/30 text-center space-y-1">
                <div className="text-xs font-bold text-accent-light">🌱 Your streak starts today</div>
                <p className="text-[10px] text-text-muted">
                  Submit your Day 1 challenge to start building your streak!
                </p>
              </div>
            ) : missedDays.length > 0 ? (
              <div className="w-full p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-1">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-400">
                  <span>🛡️</span>
                  <span>Day 7 missed — protected by a freeze token</span>
                </div>
                <p className="text-[10px] text-text-muted">
                  Your streak is safe and unbroken!
                </p>
              </div>
            ) : (
              <div className="w-full p-3 rounded-xl bg-accent-subtle/30 border border-accent/20 text-left space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-accent-light">
                  <span>🌙</span>
                  <span>Night Owl Grace</span>
                </div>
                <p className="text-[10px] text-text-muted leading-tight">
                  Still building tonight? Your work can count toward today&apos;s streak.
                </p>
              </div>
            )}
          </div>

          {/* CARD 3: 60-DAY JOURNEY GRID (ORDER-3 ON MOBILE, ORDER-3 ON DESKTOP) */}
          <div className="order-3 lg:order-3 lg:col-span-3 glass-panel p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-text-primary">60-Day Journey</span>
              <button className="text-text-muted text-xs min-h-[36px] min-w-[36px] flex items-center justify-center">•••</button>
            </div>

            {/* 60 Numbered Day Circles */}
            <div className="grid grid-cols-6 xs:grid-cols-7 gap-2 my-2 max-h-[240px] overflow-y-auto pr-1">
              {journeyDays.map((d) => {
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
                    className={`aspect-square min-h-[36px] min-w-[36px] rounded-full flex items-center justify-center text-[11px] font-mono font-bold transition-transform hover:scale-110 active:scale-95 ${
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

        {/* CHALLENGE PROGRESS ROW */}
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
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-[0_0_15px_#FFFFFF,0_0_25px_#EC4899] animate-pulse" />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono font-semibold text-text-muted">
            <span>Day 1</span>
            <span className="text-text-primary font-bold">{completedDaysCount} of 60 completed</span>
            <span>Day 60</span>
          </div>
        </section>

        {/* 4 STAT GAUGES GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* STAT 1: COMPLETION */}
          <div className="glass-panel p-4 flex items-center gap-4">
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
              <div className="text-2xl font-black text-text-primary font-mono">{completedDaysCount}</div>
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
              <div className="text-2xl font-black text-text-primary font-mono">{currentUser.longestStreak}</div>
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
              <div className="text-2xl font-black text-text-primary font-mono">{totalXp}</div>
              <div className="text-xs font-bold text-text-secondary">XP Points</div>
              <div className="text-[10px] text-pink-400 font-medium mt-0.5">Next reward at {totalXp + 50} XP</div>
            </div>
          </div>
        </section>

        {/* RECENT ACTIVITY & LEADERBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-text-primary">Today&apos;s Activity</h3>
              <button className="text-text-muted text-xs">•••</button>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-4 relative">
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
              ].map((u) => (
                <div key={u.rank} className="flex items-center justify-between gap-3 p-2 rounded-xl bg-bg-tertiary/50 border border-border">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold font-mono text-text-muted">{u.rank}</span>
                    <div className="w-7 h-7 rounded-full bg-accent/30 flex items-center justify-center text-xs font-bold text-accent-light">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-text-primary flex items-center gap-1">
                        <span>{u.name}</span>
                        {u.crown && <span>👑</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: `${u.percent}%` }} />
                    </div>
                    <span className="text-[11px] font-mono text-text-muted font-bold">{u.streak}</span>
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
