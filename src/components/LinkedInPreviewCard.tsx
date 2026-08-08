import type { LinkedinPreview } from "@/lib/types";
import { formatDateTime } from "@/lib/helpers";

interface LinkedInPreviewCardProps {
  preview: LinkedinPreview;
}

export default function LinkedInPreviewCard({
  preview,
}: LinkedInPreviewCardProps) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary overflow-hidden animate-scale-in">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="white"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-text-primary">
            {preview.authorName}
          </div>
          <div className="text-xs text-text-muted">
            {formatDateTime(preview.timestamp)}
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 py-3">
        <p className="text-sm text-text-secondary leading-relaxed">
          {preview.postText}
        </p>
      </div>

      {/* Engagement Bar (faux) */}
      <div className="px-4 py-2.5 border-t border-border flex items-center gap-4 text-xs text-text-muted">
        <span className="flex items-center gap-1">
          <span>👍</span>
          <span>12</span>
        </span>
        <span className="flex items-center gap-1">
          <span>💬</span>
          <span>3 comments</span>
        </span>
        <span className="flex items-center gap-1">
          <span>🔄</span>
          <span>2 reposts</span>
        </span>
      </div>
    </div>
  );
}
