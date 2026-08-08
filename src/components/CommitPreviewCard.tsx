import type { CommitPreview } from "@/lib/types";

interface CommitPreviewCardProps {
  preview: CommitPreview;
}

export default function CommitPreviewCard({ preview }: CommitPreviewCardProps) {
  const totalLines = preview.linesAdded + preview.linesRemoved;
  const addedPercent = totalLines > 0 ? (preview.linesAdded / totalLines) * 100 : 50;

  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary overflow-hidden animate-scale-in">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-[var(--radius-md)] bg-bg-tertiary flex items-center justify-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="text-text-secondary"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-text-primary truncate">
            {preview.repoName}
          </div>
          <div className="text-xs text-text-muted truncate">
            {preview.commitMessage}
          </div>
        </div>
      </div>

      {/* Diff Stats */}
      <div className="px-4 py-3 flex items-center gap-4">
        <div className="flex items-center gap-3 text-xs">
          <span className="text-text-secondary">
            {preview.filesChanged} {preview.filesChanged === 1 ? "file" : "files"}
          </span>
          <span className="text-success font-medium">+{preview.linesAdded}</span>
          <span className="text-error font-medium">-{preview.linesRemoved}</span>
        </div>

        {/* Diff bar */}
        <div className="flex-1 h-2 bg-bg-tertiary rounded-[var(--radius-full)] overflow-hidden flex">
          <div
            className="h-full bg-success transition-all duration-500"
            style={{ width: `${addedPercent}%` }}
          />
          <div
            className="h-full bg-error transition-all duration-500"
            style={{ width: `${100 - addedPercent}%` }}
          />
        </div>
      </div>

      {/* Code Snippet */}
      {preview.codeSnippet && (
        <div className="border-t border-border">
          <pre className="px-4 py-3 text-xs leading-relaxed overflow-x-auto text-text-secondary font-[family-name:var(--font-jetbrains)]">
            <code>{preview.codeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
