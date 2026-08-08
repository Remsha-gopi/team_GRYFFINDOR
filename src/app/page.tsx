import Link from "next/link";
import AppLayout from "@/components/AppLayout";

export default function LandingPage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-16 pb-24">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 text-center space-y-6">
          {/* Live Cohort Pill */}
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
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08]">
            <span className="text-text-primary">Build something real.</span>
            <br />
            <span className="text-text-primary">Every day.</span>
            <br />
            <span className="bg-gradient-to-r from-accent-light via-accent to-secondary-pink bg-clip-text text-transparent">
              For 60 days.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xs sm:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed pt-1">
            The daily coding challenge that turns Indian engineering students into developers recruiters compete for. Ship daily, build public proof on GitHub &amp; LinkedIn.
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              id="cta-start-challenge"
              className="btn-primary-gradient w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(139,92,246,0.5)]"
            >
              <span>START YOUR CHALLENGE</span>
              <span>→</span>
            </Link>

            <Link
              href="/day/12"
              id="cta-see-example"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-border bg-bg-secondary hover:bg-bg-tertiary text-text-primary font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Explore Day 12 Demo</span>
              <span className="text-accent-light">→</span>
            </Link>
          </div>

          {/* Live Stats */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { label: "Active Challengers", val: "500+" },
              { label: "Partner Colleges", val: "40+" },
              { label: "Commits Pushed", val: "12,000+" },
              { label: "Completion Rate", val: "92%" },
            ].map((s) => (
              <div key={s.label} className="glass-panel p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-text-primary font-mono">
                  {s.val}
                </div>
                <div className="text-[10px] text-text-muted font-medium uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="space-y-8 pt-8 border-t border-border">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
              How The 60-Day Format Works
            </h2>
            <p className="text-xs text-text-secondary">
              Three simple daily steps that build proof recruiters cannot ignore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Pick Your Track",
                desc: "Choose Full-Stack, Frontend, or Backend. Get a structured 60-day project roadmap.",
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

      </div>
    </AppLayout>
  );
}
