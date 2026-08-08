interface ShimmerLoaderProps {
  lines?: number;
  showAvatar?: boolean;
}

export default function ShimmerLoader({
  lines = 3,
  showAvatar = true,
}: ShimmerLoaderProps) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary overflow-hidden p-4 space-y-3">
      {showAvatar && (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-[var(--radius-md)] shimmer-bg" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-32 rounded shimmer-bg" />
            <div className="h-2.5 w-20 rounded shimmer-bg" />
          </div>
        </div>
      )}
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 rounded shimmer-bg"
          style={{ width: `${85 - i * 15}%` }}
        />
      ))}
    </div>
  );
}
