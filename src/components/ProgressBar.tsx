import type { DayEntry } from "@/lib/types";

interface ProgressBarProps {
  days: DayEntry[];
  totalDays?: number;
}

export default function ProgressBar({ days, totalDays = 60 }: ProgressBarProps) {
  const completed = days.filter((d) => d.status === "completed").length;
  const missed = days.filter((d) => d.status === "missed").length;
  const todayExists = days.some((d) => d.status === "today");

  const completedPercent = (completed / totalDays) * 100;
  const missedPercent = (missed / totalDays) * 100;
  const todayPercent = todayExists ? (1 / totalDays) * 100 : 0;

  return (
    <div className="w-full">
      {/* Bar */}
      <div className="w-full h-3 bg-bg-tertiary rounded-[var(--radius-full)] overflow-hidden flex">
        {completedPercent > 0 && (
          <div
            className="h-full bg-success rounded-l-[var(--radius-full)] transition-all duration-700 ease-out"
            style={{ width: `${completedPercent}%` }}
          />
        )}
        {missedPercent > 0 && (
          <div
            className="h-full bg-error/60 transition-all duration-700 ease-out"
            style={{ width: `${missedPercent}%` }}
          />
        )}
        {todayPercent > 0 && (
          <div
            className="h-full bg-accent animate-pulse-glow transition-all duration-700 ease-out"
            style={{ width: `${todayPercent}%` }}
          />
        )}
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-2 text-xs text-text-muted">
        <span>Day 1</span>
        <span className="text-text-secondary font-medium">
          {completed} of {totalDays} completed
        </span>
        <span>Day {totalDays}</span>
      </div>
    </div>
  );
}
