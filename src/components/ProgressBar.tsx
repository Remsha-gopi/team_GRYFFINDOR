"use client";

import { useEffect, useState } from "react";
import type { DayEntry } from "@/lib/types";

interface ProgressBarProps {
  days: DayEntry[];
  totalDays?: number;
}

export default function ProgressBar({ days, totalDays = 60 }: ProgressBarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const completed = days.filter((d) => d.status === "completed").length;
  const missed = days.filter((d) => d.status === "missed").length;
  const todayExists = days.some((d) => d.status === "today");

  const completedPercent = (completed / totalDays) * 100;
  const missedPercent = (missed / totalDays) * 100;
  const todayPercent = todayExists ? (1 / totalDays) * 100 : 0;
  const overallPercent = Math.round(((completed + (todayExists ? 0.5 : 0)) / totalDays) * 100);

  return (
    <div className="w-full space-y-3 select-none">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-text-primary">
            Challenge Progress
          </span>
          <span className="px-2 py-0.5 rounded-full bg-accent-subtle border border-accent/20 text-xs font-bold text-accent-light">
            {overallPercent}% Complete
          </span>
        </div>
        <span className="text-xs font-medium text-text-secondary font-mono">
          {completed} / {totalDays} Days Completed
        </span>
      </div>

      {/* Multi-Segment Glowing Progress Bar Track */}
      <div className="relative w-full h-3.5 bg-bg-tertiary/80 rounded-full p-0.5 border border-border/80 overflow-hidden shadow-inner flex">
        {/* Completed Segment (Emerald Success Gradient) */}
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-l-full transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(16,185,129,0.4)]"
          style={{ width: mounted ? `${completedPercent}%` : "0%" }}
        />

        {/* Missed Segment (Crimson Error) */}
        {missedPercent > 0 && (
          <div
            className="h-full bg-gradient-to-r from-red-600 to-rose-500 transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(239,68,68,0.4)]"
            style={{ width: mounted ? `${missedPercent}%` : "0%" }}
          />
        )}

        {/* Today's Active Segment (Electric Purple / Pink Glow) */}
        {todayPercent > 0 && (
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-accent to-pink-500 animate-pulse shadow-[0_0_15px_rgba(124,58,237,0.8)] transition-all duration-1000 ease-out"
            style={{ width: mounted ? `${todayPercent}%` : "0%" }}
          />
        )}
      </div>

      {/* Progress Metric Legend */}
      <div className="flex items-center justify-between text-[11px] text-text-muted font-medium pt-1">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
            <span className="text-text-secondary">{completed} Completed</span>
          </span>

          {missed > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(239,68,68,0.6)]" />
              <span className="text-text-secondary">{missed} Missed</span>
            </span>
          )}

          {todayExists && (
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="text-accent-light font-semibold">Today Active</span>
            </span>
          )}
        </div>

        <span className="font-mono text-text-muted">
          {totalDays - completed} days remaining
        </span>
      </div>
    </div>
  );
}
