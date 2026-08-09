"use client";

import { useEffect, useState } from "react";

interface StreakBadgeProps {
  streak: number;
  graceTokensRemaining: number;
  totalGraceTokens: number;
  size?: "sm" | "lg";
}

export default function StreakBadge({
  streak,
  graceTokensRemaining,
  totalGraceTokens,
  size = "lg",
}: StreakBadgeProps) {
  const [displayCount, setDisplayCount] = useState(0);
  const isLarge = size === "lg";

  // Animated count-up effect
  useEffect(() => {
    if (streak === 0) {
      setDisplayCount(0);
      return;
    }

    let start = 0;
    const duration = 1200; // ms
    const increment = Math.max(1, Math.ceil(streak / 25));
    const stepTime = Math.max(20, Math.floor(duration / (streak / increment)));

    const timer = setInterval(() => {
      start += increment;
      if (start >= streak) {
        setDisplayCount(streak);
        clearInterval(timer);
      } else {
        setDisplayCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [streak]);

  // SVG Circular Ring setup
  const radius = isLarge ? 54 : 32;
  const strokeWidth = isLarge ? 6 : 4;
  const circumference = 2 * Math.PI * radius;
  // Let progress percentage represent streak progress up to a 30-day milestone, or 100%
  const progressPercent = Math.min(100, Math.max(10, (streak / 60) * 100));
  const dashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      {/* Animated Circular Progress Ring Container */}
      <div className="relative flex items-center justify-center">
        {/* Ambient Glow behind ring */}
        {streak > 0 && (
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-tr from-accent/30 to-streak-fire/30 blur-xl animate-pulse-glow ${
              isLarge ? "scale-125" : "scale-110"
            }`}
          />
        )}

        {/* SVG Circle Ring */}
        <svg
          className={`transform -rotate-90 relative ${isLarge ? "w-28 h-28 sm:w-32 sm:h-32" : "w-18 h-18"}`}
          viewBox={`0 0 ${(radius + strokeWidth) * 2} ${(radius + strokeWidth) * 2}`}
        >
          <defs>
            <linearGradient id="streakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#FF6B35" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Track Circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Animated Progress Circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="url(#streakGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className={`leading-none animate-fire ${
              isLarge ? "text-xl mb-0.5" : "text-base"
            }`}
            role="img"
            aria-label="Fire streak icon"
          >
            🔥
          </span>

          <span
            className={`font-black tracking-tight tabular-nums ${
              streak > 0
                ? "gradient-text-orange-yellow drop-shadow-[0_2px_10px_rgba(255,107,53,0.4)]"
                : "text-text-muted"
            } ${isLarge ? "text-2xl sm:text-3xl" : "text-lg"}`}
          >
            {displayCount}
          </span>

          <span
            className={`font-bold tracking-wider uppercase text-text-muted ${
              isLarge ? "text-[9px] mt-0.5" : "text-[8px]"
            }`}
          >
            {streak === 0 ? "START" : streak === 1 ? "DAY" : "DAYS"}
          </span>
        </div>
      </div>

      {/* Grace Token Status Indicators */}
      <div className="flex flex-col items-center gap-1.5 bg-bg-tertiary/60 border border-border/80 px-3 py-1.5 rounded-full">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-text-secondary">Grace Tokens:</span>
          <div className="flex gap-1.5">
            {Array.from({ length: totalGraceTokens || 2 }).map((_, i) => {
              const isAvailable = i < (graceTokensRemaining ?? 0);
              return (
                <div
                  key={i}
                  className={`relative rounded-full transition-all duration-300 ${
                    isLarge ? "w-3.5 h-3.5" : "w-2.5 h-2.5"
                  } ${
                    isAvailable
                      ? "bg-warning shadow-[0_0_8px_rgba(245,158,11,0.6)] ring-1 ring-warning/50 animate-pulse"
                      : "bg-bg-primary border border-border opacity-50"
                  }`}
                  title={
                    isAvailable
                      ? "Grace Token Available — Saves your streak if a day is missed"
                      : "Grace Token Used"
                  }
                >
                  {isAvailable && (
                    <span className="absolute inset-0 rounded-full bg-warning/40 animate-ping opacity-30" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <span className="text-[10px] text-text-muted font-medium">
          {streak === 0 ? "Your streak starts today" : `${graceTokensRemaining ?? 0} of ${totalGraceTokens || 2} active`}
        </span>
      </div>
    </div>
  );
}
