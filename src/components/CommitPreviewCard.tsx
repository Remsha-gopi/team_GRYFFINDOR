import type { CommitPreview } from "@/lib/types";

interface CommitPreviewCardProps {
  preview: CommitPreview;
}

export default function CommitPreviewCard({ preview }: CommitPreviewCardProps) {
  const totalLines = preview.linesAdded + preview.linesRemoved;
  const addedPercent = totalLines > 0 ? (preview.linesAdded / totalLines) * 100 : 50;

  return (
    <div className="glass-panel overflow-hidden border border-border/80 bg-bg-secondary/90 shadow-elevated animate-scale-in">
      {/* Card Header */}
      <div className="px-4 py-3 border-b border-border/80 flex items-center justify-between bg-bg-tertiary/40">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-bg-tertiary border border-border flex items-center justify-center text-text-primary shadow-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-text-primary truncate flex items-center gap-1.5">
              <span>{preview.repoName}</span>
              <span className="px-1.5 py-0.2 rounded bg-accent-subtle text-accent-light text-[10px]">Verified Commit</span>
            </div>
            <div className="text-[11px] text-text-muted truncate mt-0.5">
              {preview.commitMessage}
            </div>
          </div>
        </div>

        <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider">GitHub</span>
      </div>

      {/* Diff Stat Summary Bar */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-4 bg-bg-primary/40 border-b border-border/40 text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="text-text-muted">{preview.filesChanged} files</span>
          <span className="text-emerald-400 font-bold">+{preview.linesAdded}</span>
          <span className="text-rose-400 font-bold">-{preview.linesRemoved}</span>
        </div>

        {/* Visual Bar */}
        <div className="w-24 h-2 bg-bg-tertiary rounded-full overflow-hidden flex border border-border/50">
          <div className="h-full bg-emerald-500" style={{ width: `${addedPercent}%` }} />
          <div className="h-full bg-rose-500" style={{ width: `${100 - addedPercent}%` }} />
        </div>
      </div>

      {/* Code Snippet Box */}
      {preview.codeSnippet && (
        <div className="bg-[#05050A] p-3 text-xs overflow-x-auto border-t border-border/40">
          <pre className="font-mono text-[11px] leading-relaxed text-text-secondary">
            <code>{preview.codeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
