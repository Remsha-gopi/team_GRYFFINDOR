import type { LinkedinPreview } from "@/lib/types";
import { formatDateTime } from "@/lib/helpers";

interface LinkedInPreviewCardProps {
  preview: LinkedinPreview;
}

export default function LinkedInPreviewCard({
  preview,
}: LinkedInPreviewCardProps) {
  return (
    <div className="glass-panel overflow-hidden border border-border/80 bg-bg-secondary/90 shadow-elevated animate-scale-in">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/80 flex items-center justify-between bg-bg-tertiary/40">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center text-white shadow-md shadow-[#0A66C2]/30">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-text-primary flex items-center gap-1.5">
              <span>{preview.authorName}</span>
              <span className="px-1.5 py-0.2 rounded bg-[#0A66C2]/20 text-[#38BDF8] text-[10px]">Public Post</span>
            </div>
            <div className="text-[11px] text-text-muted">
              {formatDateTime(preview.timestamp)}
            </div>
          </div>
        </div>

        <span className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider">LinkedIn</span>
      </div>

      {/* Post Text */}
      <div className="p-4 text-xs text-text-secondary leading-relaxed bg-bg-primary/20">
        <p className="whitespace-pre-line">{preview.postText}</p>
      </div>

      {/* Engagement */}
      <div className="px-4 py-2.5 bg-bg-tertiary/30 border-t border-border/40 flex items-center gap-4 text-[11px] text-text-muted">
        <span className="flex items-center gap-1 font-medium text-amber-400">
          <span>🔥</span>
          <span>Build Proof</span>
        </span>
        <span className="flex items-center gap-1">
          <span>👍</span>
          <span>12 Likes</span>
        </span>
        <span className="flex items-center gap-1">
          <span>💬</span>
          <span>3 Comments</span>
        </span>
      </div>
    </div>
  );
}
