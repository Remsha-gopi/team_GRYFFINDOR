"use client";

import { useState, useCallback } from "react";
import type { CommitPreview, LinkedinPreview } from "@/lib/types";
import {
  simulateCommitPreviewFetch,
  simulateLinkedinPreviewFetch,
} from "@/lib/helpers";
import { useAuth } from "@/context/AuthContext";
import CommitPreviewCard from "./CommitPreviewCard";
import LinkedInPreviewCard from "./LinkedInPreviewCard";
import ShimmerLoader from "./ShimmerLoader";

interface SubmissionFormProps {
  dayNumber: number;
  onSubmit: (data: {
    githubUrl: string;
    linkedinUrl: string;
    commitPreview: CommitPreview;
    linkedinPreview: LinkedinPreview;
  }) => void;
}

export default function SubmissionForm({
  dayNumber,
  onSubmit,
}: SubmissionFormProps) {
  const { user } = useAuth();
  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [commitPreview, setCommitPreview] = useState<CommitPreview | null>(null);
  const [linkedinPreview, setLinkedinPreview] = useState<LinkedinPreview | null>(null);
  const [loadingCommit, setLoadingCommit] = useState(false);
  const [loadingLinkedin, setLoadingLinkedin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bothPreviewsReady = commitPreview !== null && linkedinPreview !== null;

  const handleGithubPaste = useCallback(
    async (value: string) => {
      setGithubUrl(value);
      if (value.includes("github.com")) {
        setLoadingCommit(true);
        setCommitPreview(null);
        const preview = await simulateCommitPreviewFetch();
        setCommitPreview(preview);
        setLoadingCommit(false);
      }
    },
    []
  );

  const handleLinkedinPaste = useCallback(
    async (value: string) => {
      setLinkedinUrl(value);
      if (value.includes("linkedin.com")) {
        setLoadingLinkedin(true);
        setLinkedinPreview(null);
        const preview = await simulateLinkedinPreviewFetch();
        setLinkedinPreview(preview);
        setLoadingLinkedin(false);
      }
    },
    []
  );

  const handleAutoFillDemo = useCallback(async () => {
    const slugName = user?.name ? user.name.toLowerCase().replace(/\s+/g, "-") : "student";
    const demoGithub = `https://github.com/${slugName}/day-${dayNumber}-challenge/commit/a1b2c3d`;
    const demoLinkedin = `https://linkedin.com/posts/${slugName}_day${dayNumber}-abtalks-activity-123456`;

    setGithubUrl(demoGithub);
    setLinkedinUrl(demoLinkedin);

    setLoadingCommit(true);
    setLoadingLinkedin(true);
    setCommitPreview(null);
    setLinkedinPreview(null);

    const [cPreview, lPreview] = await Promise.all([
      simulateCommitPreviewFetch(),
      simulateLinkedinPreviewFetch(),
    ]);

    setCommitPreview(cPreview);
    setLoadingCommit(false);

    setLinkedinPreview(lPreview);
    setLoadingLinkedin(false);
  }, [user, dayNumber]);

  const handleSubmit = async () => {
    if (!bothPreviewsReady || !commitPreview || !linkedinPreview) return;
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    onSubmit({
      githubUrl,
      linkedinUrl,
      commitPreview,
      linkedinPreview,
    });
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-4 gap-3">
        <div>
          <h3 className="text-base font-bold text-text-primary flex items-center gap-2 flex-wrap">
            <span>Proof of Work Submission</span>
            <span className="px-2 py-0.5 rounded-full bg-accent/20 border border-accent/30 text-[10px] font-semibold text-accent-light">
              Day {dayNumber}
            </span>
          </h3>
          <p className="text-xs text-text-muted mt-1 leading-relaxed">
            Paste your GitHub commit link and LinkedIn post link to unfurl live preview cards.
          </p>
        </div>

        {/* DEMO AUTO-FILL BUTTON & CAPTION */}
        <div className="flex flex-col items-start sm:items-end shrink-0">
          <button
            type="button"
            onClick={handleAutoFillDemo}
            className="w-full sm:w-auto min-h-[44px] px-3.5 py-2 rounded-xl bg-accent-subtle/60 hover:bg-accent/30 border border-accent/40 text-accent-light text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95"
            title="Auto-fills example URLs to preview the proof cards instantly"
          >
            <span>✨</span>
            <span>Try Demo Data</span>
          </button>
          <span className="text-[10px] text-text-muted mt-1 font-medium">
            Fills example URLs so you can see live preview instantly
          </span>
        </div>
      </div>

      {/* GitHub URL Input */}
      <div className="space-y-2.5">
        <label
          htmlFor={`github-url-${dayNumber}`}
          className="block text-xs font-semibold uppercase tracking-wider text-text-secondary"
        >
          1. GitHub Commit URL
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </div>
          <input
            id={`github-url-${dayNumber}`}
            type="url"
            placeholder="https://github.com/your-username/repo/commit/abc123"
            value={githubUrl}
            onChange={(e) => handleGithubPaste(e.target.value)}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData("text");
              e.preventDefault();
              handleGithubPaste(pasted);
            }}
            className="w-full h-12 pl-10 pr-4 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 focus:shadow-[0_0_20px_rgba(124,58,237,0.25)] transition-all font-mono"
          />
        </div>

        {/* Commit Preview or Shimmer */}
        {loadingCommit && <ShimmerLoader lines={3} showAvatar={true} />}
        {commitPreview && !loadingCommit && (
          <CommitPreviewCard preview={commitPreview} />
        )}
      </div>

      {/* LinkedIn URL Input */}
      <div className="space-y-2.5">
        <label
          htmlFor={`linkedin-url-${dayNumber}`}
          className="block text-xs font-semibold uppercase tracking-wider text-text-secondary"
        >
          2. LinkedIn Post URL
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </div>
          <input
            id={`linkedin-url-${dayNumber}`}
            type="url"
            placeholder="https://linkedin.com/posts/your-post-id"
            value={linkedinUrl}
            onChange={(e) => handleLinkedinPaste(e.target.value)}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData("text");
              e.preventDefault();
              handleLinkedinPaste(pasted);
            }}
            className="w-full h-12 pl-10 pr-4 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 focus:shadow-[0_0_20px_rgba(124,58,237,0.25)] transition-all font-mono"
          />
        </div>

        {/* LinkedIn Preview or Shimmer */}
        {loadingLinkedin && <ShimmerLoader lines={4} showAvatar={true} />}
        {linkedinPreview && !loadingLinkedin && (
          <LinkedInPreviewCard preview={linkedinPreview} />
        )}
      </div>

      {/* Submit Button */}
      <button
        id={`submit-day-${dayNumber}`}
        onClick={handleSubmit}
        disabled={!bothPreviewsReady || isSubmitting}
        className={`w-full h-12 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
          bothPreviewsReady && !isSubmitting
            ? "btn-primary-gradient cursor-pointer"
            : "bg-bg-tertiary text-text-muted border border-border cursor-not-allowed opacity-60"
        }`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            Verifying Submissions...
          </span>
        ) : bothPreviewsReady ? (
          `Submit Day ${dayNumber} Proof →`
        ) : (
          "Paste Both Valid URLs to Submit"
        )}
      </button>

      {!bothPreviewsReady && (
        <p className="text-[11px] text-text-muted text-center italic">
          💡 Simulated proof preview active: Paste any github.com and linkedin.com link to trigger previews.
        </p>
      )}
    </div>
  );
}
