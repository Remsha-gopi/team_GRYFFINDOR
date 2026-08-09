"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import jsPDF from "jspdf";

export default function CertificateClient() {
  const { user } = useAuth();
  const svgRef = useRef<SVGSVGElement>(null);
  const [downloading, setDownloading] = useState(false);

  // Default fallback to Lokesh completed state if testing without stored session
  const currentUser = user || {
    name: "Lokesh",
    email: "lokesh@demo.com",
    college: "dmi college",
    domain: "Python" as const,
    currentDay: 60,
    streak: 60,
    longestStreak: 60,
    graceTokensRemaining: 2,
    totalGraceTokens: 2,
    completionPercent: 100,
    completedDays: Array.from({ length: 60 }, (_, i) => i + 1),
    completionDate: "2026-08-09",
  };

  const isCompleted =
    currentUser.completedDays?.length === 60 ||
    (currentUser.currentDay === 60 && currentUser.completedDays?.length === 60);

  // Formatted date string
  const rawDate = currentUser.completionDate || new Date().toISOString();
  const formattedDate = new Date(rawDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const domainTitle = currentUser.domain || "Web Development";

  const handleDownloadPDF = async () => {
    if (!svgRef.current) return;
    try {
      setDownloading(true);

      // Serialize SVG element to data URL
      const svgElement = svgRef.current;
      const svgData = new XMLSerializer().serializeToString(svgElement);
      const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.crossOrigin = "anonymous";

      img.onload = () => {
        // High resolution canvas for sharp PDF rendering (2000x1400 px)
        const canvas = document.createElement("canvas");
        canvas.width = 2000;
        canvas.height = 1400;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);

        const imgData = canvas.toDataURL("image/png", 1.0);
        const pdf = new jsPDF({
          orientation: "landscape",
          unit: "mm",
          format: "a4",
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        const safeName = currentUser.name.replace(/[^a-zA-Z0-9]/g, "-");
        pdf.save(`ABTalks-Certificate-${safeName}.pdf`);
        setDownloading(false);
      };

      img.onerror = (err) => {
        console.error("Error loading SVG image for PDF export", err);
        setDownloading(false);
      };

      img.src = url;
    } catch (err) {
      console.error("Failed to generate PDF", err);
      setDownloading(false);
    }
  };

  if (!isCompleted) {
    return (
      <AppLayout>
        <div className="p-6 max-w-xl mx-auto py-16 text-center space-y-6">
          <div className="glass-panel p-8 space-y-4 border-amber-500/30">
            <div className="text-5xl">🔒</div>
            <h1 className="text-xl font-extrabold text-text-primary">
              Certificate Locked
            </h1>
            <p className="text-xs text-text-secondary leading-relaxed max-w-sm mx-auto">
              You must complete all 60 days of your challenge track to unlock your official ABTalks Completion Certificate.
            </p>

            <div className="p-3 rounded-xl bg-bg-tertiary border border-border text-xs font-mono">
              Current Progress: <span className="font-bold text-accent-light">{currentUser.completedDays?.length || 0} of 60 days</span>
            </div>

            <div className="pt-2">
              <Link
                href="/dashboard"
                className="btn-primary-gradient inline-block px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Back to Dashboard →
              </Link>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6 pb-24">
        
        {/* HEADER BAR */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-5 border-amber-500/40 bg-gradient-to-r from-amber-950/30 via-bg-secondary to-bg-tertiary">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-xs font-extrabold text-amber-300 mb-1">
              <span>🎓 Official Completion Artifact</span>
              <span>&bull;</span>
              <span>60-Day Graduate</span>
            </div>
            <h1 className="text-2xl font-extrabold text-text-primary">
              Your Certificate of Completion
            </h1>
            <p className="text-xs text-text-secondary mt-0.5">
              Verified proof of 60 days consistent coding in {domainTitle}.
            </p>
          </div>

          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            id="download-pdf-btn"
            className="w-full sm:w-auto px-6 min-h-[48px] rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <span>{downloading ? "⏳ Generating PDF..." : "📥 Download PDF Certificate"}</span>
          </button>
        </div>

        {/* CERTIFICATE VECTOR PREVIEW CONTAINER */}
        <div className="p-2 sm:p-4 bg-bg-primary rounded-2xl border border-border/60 shadow-2xl flex justify-center w-full">
          <svg
            ref={svgRef}
            id="cert-svg-element"
            viewBox="0 0 1000 700"
            className="w-full max-w-4xl h-auto aspect-[1000/700] shadow-2xl rounded-lg select-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Background gradient */}
              <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#fffdfa" />
              </linearGradient>

              {/* Gold gradient */}
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>

              {/* Gold ribbon gradient */}
              <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>

              {/* Seal gradient */}
              <linearGradient id="sealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>

            {/* BASE CANVAS BACKGROUND */}
            <rect width="1000" height="700" fill="url(#bgGrad)" rx="8" />

            {/* NAVY TOP LEFT WAVE SHAPE */}
            <path
              d="M 0 0 L 320 0 C 300 130, 240 230, 130 260 C 50 280, 0 230, 0 170 Z"
              fill="#0f172a"
            />
            {/* GOLD ACCENT TOP LEFT WAVE */}
            <path
              d="M 0 170 C 0 230, 50 280, 130 260 C 240 230, 300 130, 320 0 L 350 0 C 330 150, 260 265, 140 290 C 40 310, 0 250, 0 170 Z"
              fill="url(#goldGrad)"
              opacity="0.65"
            />

            {/* GOLD & NAVY RIGHT CENTER RIBBON WAVES */}
            <g transform="rotate(-6 1000 350)">
              {/* Outer Gold Ribbon */}
              <path
                d="M 1020 180 C 850 180, 720 270, 640 360 C 570 440, 610 520, 710 540 C 820 560, 960 480, 1020 440 Z"
                fill="url(#ribbonGrad)"
                opacity="0.9"
              />
              {/* Inner Navy Ribbon */}
              <path
                d="M 1020 220 C 870 220, 750 290, 680 370 C 620 430, 650 490, 730 505 C 830 525, 960 460, 1020 420 Z"
                fill="#0f172a"
              />
            </g>

            {/* NAVY BOTTOM LEFT WAVE SHAPE */}
            <path
              d="M 0 490 C 90 480, 190 510, 250 570 C 300 620, 290 700, 240 700 L 0 700 Z"
              fill="#0f172a"
            />

            {/* OUTER GOLD FRAME & DOUBLE BORDER */}
            <rect x="16" y="16" width="968" height="668" rx="8" fill="none" stroke="#d97706" strokeWidth="6" />
            <rect x="26" y="26" width="948" height="648" rx="5" fill="none" stroke="#f59e0b" strokeWidth="2" />
            <rect x="34" y="34" width="932" height="632" rx="3" fill="none" stroke="#0f172a" strokeWidth="1" opacity="0.25" />

            {/* LOGO: AB TALKS */}
            <g transform="translate(500, 85)">
              <text textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="28" letterSpacing="-1">
                <tspan fill="#d97706">AB</tspan>
                <tspan fill="#0f172a"> TALKS</tspan>
              </text>
            </g>

            {/* MAIN HEADER: CERTIFICATE OF 60 DAYS TASKS COMPLETION */}
            <text x="500" y="142" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="42" fill="#0f172a" letterSpacing="5">
              CERTIFICATE
            </text>

            {/* SUBHEADER DIVIDER */}
            <line x1="390" y1="162" x2="455" y2="162" stroke="#d97706" strokeWidth="2" />
            <text x="500" y="167" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="13" fill="#b45309" letterSpacing="3">
              OF
            </text>
            <line x1="545" y1="162" x2="610" y2="162" stroke="#d97706" strokeWidth="2" />

            <text x="500" y="196" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="15" fill="#b45309" letterSpacing="3">
              60 DAYS TASKS COMPLETION
            </text>

            {/* CENTER SEAL / BADGE GRAPHIC */}
            <g transform="translate(500, 260)">
              {/* Outer Laurel Wreath Ring (Dotted Gold) */}
              <circle cx="0" cy="0" r="48" fill="none" stroke="#d97706" strokeWidth="2.5" strokeDasharray="5,4" opacity="0.9" />
              <circle cx="0" cy="0" r="42" fill="url(#sealGrad)" stroke="#b45309" strokeWidth="2" />
              <circle cx="0" cy="0" r="35" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
              
              <text x="0" y="-1" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="22" fill="#fde047">
                60
              </text>
              <text x="0" y="16" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="9" fill="#fde047" letterSpacing="2">
                DAYS
              </text>

              {/* Gold Laurel Wreath Leaves SVG */}
              <path d="M -44,0 C -48,-15 -35,-35 -15,-44 M 44,0 C 48,-15 35,-35 15,-44" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="0,48 4,55 12,55 5,60 7,68 0,63 -7,68 -5,60 -12,55 -4,55" fill="#d97706" />
            </g>

            {/* PROUDLY PRESENTED TO */}
            <text x="500" y="375" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="12" fill="#475569" letterSpacing="3">
              PROUDLY PRESENTED TO
            </text>

            {/* RECIPIENT NAME WITH UNDERLINE & DIAMOND */}
            <text x="500" y="438" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="40" fill="#0f172a">
              {currentUser.name}
            </text>
            <line x1="300" y1="458" x2="700" y2="458" stroke="#d97706" strokeWidth="2" />
            <polygon points="500,453 505,458 500,463 495,458" fill="#d97706" />

            {/* BODY TEXT */}
            <text x="500" y="500" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="500" fontSize="13" fill="#475569">
              for successfully completing 60 days of consistent learning, building, and growing on ABTalks.
            </text>

            {/* COURSE ENROLLED */}
            <text x="500" y="542" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="11" fill="#b45309" letterSpacing="2">
              COURSE ENROLLED
            </text>
            <text x="500" y="572" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="22" fill="#0f172a">
              {domainTitle}
            </text>
            <line x1="380" y1="582" x2="620" y2="582" stroke="#0f172a" strokeWidth="2" />

            {/* FOOTER ROW */}
            <line x1="60" y1="620" x2="940" y2="620" stroke="#d97706" strokeWidth="1" opacity="0.3" />
            <line x1="500" y1="630" x2="500" y2="665" stroke="#d97706" strokeWidth="1.5" />

            {/* COMPLETION DATE (LEFT) */}
            <g transform="translate(130, 634)">
              <rect x="0" y="0" width="22" height="22" rx="4" fill="#f59e0b" opacity="0.2" />
              <text x="11" y="15" textAnchor="middle" fontSize="13">📅</text>
              <text x="32" y="10" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="9" fill="#64748b" letterSpacing="1">
                COMPLETION DATE
              </text>
              <text x="32" y="25" fontFamily="monospace" fontWeight="800" fontSize="14" fill="#0f172a">
                {formattedDate}
              </text>
            </g>

            {/* TAGLINE (RIGHT) */}
            <g transform="translate(540, 634)">
              <rect x="0" y="0" width="22" height="22" rx="4" fill="#f59e0b" opacity="0.2" />
              <text x="11" y="15" textAnchor="middle" fontSize="13">🏆</text>
              <text x="32" y="10" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="11" fill="#0f172a" letterSpacing="1">
                CONSISTENCY IS YOUR SUPERPOWER
              </text>
              <text x="32" y="24" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="9" fill="#b45309">
                ABTALKS VERIFIED CREED
              </text>
            </g>

          </svg>
        </div>

      </div>
    </AppLayout>
  );
}
