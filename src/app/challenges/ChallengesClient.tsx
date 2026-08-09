"use client";

import { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import mainData from "@/data/mockData.json";
import type { MockData, DayEntry, Domain } from "@/lib/types";
import { getDomainTask, getCurriculumTask } from "@/lib/helpers";

const mockData = mainData as unknown as MockData;

export default function ChallengesClient() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<"all" | "completed" | "missed" | "upcoming">("all");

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
  const currentDayNum = currentUser.currentDay ?? 1;
  const completedSet = new Set(currentUser.completedDays || []);

  const allDays = Array.from({ length: 60 }, (_, idx) => {
    const dayNum = idx + 1;
    const isCompleted = completedSet.has(dayNum);
    const mockDay = mockData.days.find((d: DayEntry) => d.day === dayNum);
    const isMissed = mockDay ? mockDay.status === "missed" && !isCompleted : false;
    const isToday = dayNum === currentDayNum;
    const task = getCurriculumTask(domain, dayNum) || getDomainTask(domain, dayNum);

    let calculatedStatus: "completed" | "missed" | "today" | "pending";
    if (isCompleted) {
      calculatedStatus = "completed";
    } else if (isToday) {
      calculatedStatus = "today";
    } else if (isMissed) {
      calculatedStatus = "missed";
    } else if (dayNum < currentDayNum) {
      calculatedStatus = "missed";
    } else {
      calculatedStatus = "pending";
    }

    return {
      day: dayNum,
      title: task.title,
      description: "brief" in task ? task.brief : task.description,
      estimatedTime: "timeEstimate" in task ? task.timeEstimate : task.estimatedTime,
      skills: [domain, "Coding"],
      status: calculatedStatus,
    };
  });

  const filteredDays = allDays.filter((d) => {
    if (filter === "completed") return d.status === "completed";
    if (filter === "missed") return d.status === "missed";
    if (filter === "upcoming") return d.status === "pending";
    return true;
  });

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6 pb-28">
        {/* HEADER SECTION */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 border-accent/30 bg-gradient-to-r from-bg-secondary via-bg-tertiary/60 to-accent-subtle/30">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-subtle border border-accent/30 text-xs font-bold text-accent-light mb-2">
              <span>🎯 60-Day Interactive Roadmap</span>
              <span>&bull;</span>
              <span className="text-secondary-pink">{domain} Track</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Challenge Flowchart
            </h1>
            <p className="text-xs text-text-secondary mt-1">
              Your connected 60-day journey from Day 1 to Day 60. Click any node to open the challenge brief.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-bg-primary/80 p-1.5 rounded-xl border border-border overflow-x-auto max-w-full">
            {[
              { id: "all", label: "All (60)" },
              { id: "completed", label: "Done" },
              { id: "missed", label: "Protected" },
              { id: "upcoming", label: "Upcoming" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as typeof filter)}
                className={`px-3 min-h-[44px] rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  filter === f.id
                    ? "bg-accent text-white shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                    : "text-text-muted hover:text-text-primary hover:bg-bg-tertiary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* FLOWCHART ROADMAP CONTAINER */}
        <div className="relative pt-4 px-2">
          {/* Central Connecting Spine Line */}
          <div className="absolute left-6 sm:left-1/2 top-10 bottom-10 w-1 bg-gradient-to-b from-accent via-secondary-pink to-emerald-500 -translate-x-1/2 opacity-30 pointer-events-none rounded-full" />

          <div className="space-y-6 relative">
            {filteredDays.map((d, index) => {
              const isEven = index % 2 === 0;
              const isCompleted = d.status === "completed";
              const isMissed = d.status === "missed";
              const isToday = d.status === "today";

              // Node status styling
              const nodeStyles = isCompleted
                ? {
                    border: "border-emerald-500/50",
                    bg: "bg-emerald-950/20",
                    badge: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
                    icon: "✓",
                    iconBg: "bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.6)]",
                    label: "Completed",
                  }
                : isMissed
                ? {
                    border: "border-amber-500/50",
                    bg: "bg-amber-950/20",
                    badge: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
                    icon: "🛡️",
                    iconBg: "bg-amber-500/20 border border-amber-500/50 text-amber-300",
                    label: "Protected Miss",
                  }
                : isToday
                ? {
                    border: "border-accent shadow-[0_0_25px_rgba(139,92,246,0.4)]",
                    bg: "bg-accent-subtle/30",
                    badge: "bg-accent text-white animate-pulse shadow-[0_0_12px_rgba(139,92,246,0.8)]",
                    icon: "🔥",
                    iconBg: "bg-accent text-white shadow-[0_0_15px_rgba(139,92,246,0.8)] animate-bounce",
                    label: "Today's Active Build",
                  }
                : {
                    border: "border-border",
                    bg: "bg-bg-secondary/60",
                    badge: "bg-bg-tertiary text-text-muted border border-border",
                    icon: "🔒",
                    iconBg: "bg-bg-tertiary text-text-muted border border-border",
                    label: "Upcoming",
                  };

              return (
                <div
                  key={d.day}
                  className={`flex flex-col sm:flex-row items-center gap-4 sm:gap-8 ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left/Right Content Card */}
                  <div className="w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0">
                    <Link
                      href={`/day/${d.day}`}
                      className={`block p-4 rounded-2xl glass-panel border transition-all duration-300 hover:scale-[1.02] hover:border-accent/60 ${nodeStyles.border} ${nodeStyles.bg}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-bg-tertiary border border-border text-text-primary">
                            Day {d.day}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${nodeStyles.badge}`}>
                            {nodeStyles.label}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-text-muted">
                          ⏱️ {d.estimatedTime}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-text-primary group-hover:text-accent-light transition-colors">
                        {d.title}
                      </h3>

                      <p className="text-xs text-text-secondary line-clamp-2 mt-1 leading-relaxed">
                        {d.description}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center justify-between text-[10px] font-mono text-text-muted">
                        <div className="flex items-center gap-1.5 truncate max-w-[200px]">
                          {d.skills.slice(0, 3).map((s) => (
                            <span key={s} className="px-1.5 py-0.5 rounded bg-bg-primary border border-border">
                              #{s}
                            </span>
                          ))}
                        </div>
                        <span className="font-bold text-accent-light flex items-center gap-1">
                          View Task &rarr;
                        </span>
                      </div>
                    </Link>
                  </div>

                  {/* Flowchart Node Marker */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 flex flex-col items-center justify-center z-10">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-mono text-sm font-bold transition-all ${nodeStyles.iconBg}`}>
                      {nodeStyles.icon}
                    </div>
                  </div>

                  {/* Empty Spacer Column for layout symmetry on Desktop */}
                  <div className="hidden sm:block w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
