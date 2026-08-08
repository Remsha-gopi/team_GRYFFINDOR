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
  const isLarge = size === "lg";

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Streak Counter */}
      <div className="relative">
        {/* Glow ring */}
        {streak > 0 && (
          <div
            className={`absolute inset-0 rounded-full bg-streak-fire/20 blur-xl animate-pulse-glow ${
              isLarge ? "scale-150" : "scale-125"
            }`}
          />
        )}

        <div
          className={`relative flex flex-col items-center justify-center rounded-full border-2 ${
            streak > 0
              ? "border-streak-fire bg-streak-fire/10"
              : "border-border bg-bg-tertiary"
          } ${isLarge ? "w-28 h-28" : "w-16 h-16"}`}
        >
          {/* Fire icon */}
          {streak > 0 && (
            <span
              className={`animate-fire ${isLarge ? "text-3xl" : "text-lg"}`}
              role="img"
              aria-label="Fire streak"
            >
              🔥
            </span>
          )}

          {/* Streak number */}
          <span
            className={`font-bold tabular-nums ${
              streak > 0 ? "text-streak-fire" : "text-text-muted"
            } ${isLarge ? "text-3xl -mt-1" : "text-lg -mt-0.5"}`}
          >
            {streak}
          </span>

          {streak > 0 && (
            <span
              className={`text-text-secondary font-medium ${
                isLarge ? "text-xs" : "text-[10px]"
              }`}
            >
              {streak === 1 ? "day" : "days"}
            </span>
          )}
        </div>
      </div>

      {/* Grace Tokens */}
      <div className="flex items-center gap-1.5">
        <div className="flex gap-1">
          {Array.from({ length: totalGraceTokens }).map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all ${
                isLarge ? "w-3 h-3" : "w-2 h-2"
              } ${
                i < graceTokensRemaining
                  ? "bg-warning shadow-[0_0_6px_rgba(245,158,11,0.4)]"
                  : "bg-bg-tertiary border border-border"
              }`}
              title={
                i < graceTokensRemaining
                  ? "Grace token available"
                  : "Grace token used"
              }
            />
          ))}
        </div>
        <span className={`text-text-muted ${isLarge ? "text-xs" : "text-[10px]"}`}>
          {graceTokensRemaining} {graceTokensRemaining === 1 ? "token" : "tokens"}
        </span>
      </div>
    </div>
  );
}
