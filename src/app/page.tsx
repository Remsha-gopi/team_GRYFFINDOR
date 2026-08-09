"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LandingPage() {
  const { openAuthModal, isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col overflow-x-hidden">
      {/* PURE MARKETING TOP BAR */}
      <header className="sticky top-0 z-40 h-16 bg-bg-primary/80 backdrop-blur-xl border-b border-border/80 px-4 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-dark via-accent to-secondary-pink flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_15px_rgba(139,92,246,0.4)] group-hover:scale-105 transition-transform">
            AB
          </div>
          <span className="font-extrabold text-lg text-text-primary tracking-tight group-hover:text-accent-light transition-colors">
            ABTalks
          </span>
        </Link>
      </header>

      {/* MARKETING HERO SECTION */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 md:py-16 space-y-12 sm:space-y-16">
        
        <section className="relative text-center space-y-5">
          {/* Ambient Lighting Orbs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[280px] bg-gradient-to-tr from-accent/20 via-secondary-pink/15 to-transparent rounded-full blur-[100px] pointer-events-none" />

          {/* Live Cohort Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent-subtle/40 backdrop-blur-md shadow-[0_0_20px_rgba(139,92,246,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-xs font-semibold text-text-primary">
              Batch 4 Active &bull; 500+ Indian College Students Enrolled
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            <span className="text-text-primary">Build something real.</span>
            <br />
            <span className="text-text-primary">Every day.</span>
            <br />
            <span className="bg-gradient-to-r from-accent-light via-accent to-secondary-pink bg-clip-text text-transparent">
              For 60 days.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed pt-1">
            The daily coding challenge that turns Indian engineering students into developers recruiters compete for. Ship daily, build public proof on GitHub &amp; LinkedIn.
          </p>

          {/* CTA Buttons */}
          <div className="pt-3 flex items-center justify-center">
            <Link
              href="/dashboard"
              id="cta-start-challenge"
              className="btn-primary-gradient w-full sm:w-auto px-8 min-h-[48px] rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(139,92,246,0.5)] cursor-pointer"
            >
              <span>START YOUR CHALLENGE</span>
              <span>→</span>
            </Link>
          </div>

          {/* Live Stats */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {[
              { label: "Active Challengers", val: "500+" },
              { label: "Partner Colleges", val: "40+" },
              { label: "Commits Pushed", val: "12,000+" },
              { label: "Completion Rate", val: "92%" },
            ].map((s) => (
              <div key={s.label} className="glass-panel p-3 sm:p-4 text-center">
                <div className="text-xl sm:text-3xl font-black text-text-primary font-mono">
                  {s.val}
                </div>
                <div className="text-[10px] text-text-muted font-medium uppercase mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="space-y-6 pt-6 border-t border-border">
          <div className="text-center space-y-1.5 max-w-xl mx-auto">
            <h2 className="text-xl sm:text-3xl font-extrabold text-text-primary">
              How The 60-Day Format Works
            </h2>
            <p className="text-xs text-text-secondary">
              Three simple daily steps that build proof recruiters cannot ignore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                step: "01",
                title: "Pick Your Track",
                desc: "Choose Web Development, AI/ML, or Python. Get a structured 60-day project roadmap.",
                icon: "🎯",
              },
              {
                step: "02",
                title: "Build & Commit Daily",
                desc: "Spend 1-3 hours daily completing that day's prompt. Push a GitHub commit and share a LinkedIn update.",
                icon: "💻",
              },
              {
                step: "03",
                title: "Maintain Your Public Streak",
                desc: "Keep your fire burning. If life happens, use limited Grace Tokens to recover missed days.",
                icon: "🔥",
              },
            ].map((item) => (
              <div key={item.step} className="glass-panel p-6 space-y-3 hover:border-accent/50 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-[10px] font-mono font-bold text-accent-light px-2 py-0.5 rounded bg-accent/20">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-text-primary">{item.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="space-y-8 pt-8 border-t border-border">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
              Built by Indian Engineering Students
            </h2>
            <p className="text-xs text-text-secondary">
              See how daily public proof transforms campus hiring outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "I went from zero portfolio projects to 47 GitHub repositories. Recruiters messaged me directly on LinkedIn.",
                name: "Sneha Reddy",
                college: "VIT Vellore",
                streak: "47 Days",
              },
              {
                quote: "The LinkedIn proof requirement forced me to document my learnings. My profile views shot up by 400%.",
                name: "Rahul Gupta",
                college: "NIT Trichy",
                streak: "60 Days",
              },
              {
                quote: "When I missed Day 7 during midterms, the Grace Token saved my streak. By Day 30, building daily was second nature.",
                name: "Ananya Iyer",
                college: "IIIT Hyderabad",
                streak: "58 Days",
              },
            ].map((t) => (
              <div key={t.name} className="glass-panel p-6 flex flex-col justify-between space-y-4">
                <p className="text-xs text-text-secondary leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-text-primary">{t.name}</div>
                    <div className="text-[10px] text-text-muted">{t.college}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-streak-fire/20 text-streak-fire text-[10px] font-bold">
                    🔥 {t.streak}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-16 text-center space-y-6 border-t border-border">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            Ready to ship 60 projects?
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
            Join 500+ Indian engineering students building their developer credibility day by day.
          </p>
          <Link
            href="/dashboard"
            id="cta-bottom-start"
            className="btn-primary-gradient inline-block px-8 py-3.5 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-[0_0_30px_rgba(139,92,246,0.5)] cursor-pointer"
          >
            Start The 60-Day Challenge Now →
          </Link>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border/80 py-6 bg-bg-secondary text-xs text-text-muted">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-accent flex items-center justify-center text-[10px] font-bold text-white">
              AB
            </div>
            <span>ABTalks 60-Day Challenge Platform &copy; 2026</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="hover:text-text-primary transition-colors cursor-pointer">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
