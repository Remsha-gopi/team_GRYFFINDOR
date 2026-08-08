import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-hidden">
        {/* HERO SECTION */}
        <section className="relative pt-16 pb-20 md:pt-28 md:pb-32 bg-grid-pattern">
          {/* Ambient Lighting Orbs */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-accent/20 via-secondary-pink/15 to-transparent rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[250px] bg-streak-fire/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
            {/* Live Cohort Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent-subtle/40 backdrop-blur-md animate-fade-in shadow-[0_0_20px_rgba(124,58,237,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-semibold text-text-primary">
                Batch 4 Active — 500+ Indian College Students Enrolled
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08]">
              <span className="text-text-primary">Build something real.</span>
              <br />
              <span className="text-text-primary">Every day.</span>
              <br />
              <span className="gradient-text-purple-pink">For 60 days.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed pt-2">
              The daily coding challenge that turns Indian engineering students into developers recruiters compete for. Ship daily, build public proof on GitHub &amp; LinkedIn, and earn your proof of work.
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboard"
                id="cta-start-challenge"
                className="btn-primary-gradient w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-extrabold tracking-wide flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(124,58,237,0.4)]"
              >
                <span>START YOUR CHALLENGE</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              <Link
                href="/day/12"
                id="cta-see-example"
                className="w-full sm:w-auto px-7 py-4 rounded-xl border border-border/80 bg-bg-secondary/80 hover:bg-bg-hover text-text-primary font-bold text-sm transition-all flex items-center justify-center gap-2 hover:border-border-accent"
              >
                <span>Explore Day 12 Demo</span>
                <span className="text-xs font-mono text-accent-light">→</span>
              </Link>
            </div>

            {/* Live Stats Row */}
            <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { label: "Active Challengers", val: "500+" },
                { label: "Partner Colleges", val: "40+" },
                { label: "Commits Pushed", val: "12,000+" },
                { label: "Challenge Completion", val: "92%" },
              ].map((s) => (
                <div key={s.label} className="glass-panel p-4 text-center border-border/60">
                  <div className="text-2xl sm:text-3xl font-extrabold text-text-primary font-mono tracking-tight">
                    {s.val}
                  </div>
                  <div className="text-[11px] text-text-muted font-medium mt-1 uppercase tracking-wider">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 border-t border-border/80 bg-bg-secondary/40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
                How The 60-Day Format Works
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary">
                Three simple daily steps that build proof recruiters cannot ignore.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: "Pick Your Track",
                  desc: "Choose Full-Stack, Frontend, or Backend. Get a structured 60-day project roadmap designed by senior engineers.",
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
                  desc: "Keep your fire burning. If life happens, use limited Grace Tokens to recover missed days without losing momentum.",
                  icon: "🔥",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="glass-panel p-6 space-y-4 hover:border-accent/50 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{item.icon}</span>
                    <span className="text-xs font-mono font-bold text-accent-light px-2.5 py-1 rounded-full bg-accent-subtle border border-accent/20">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-text-primary group-hover:text-accent-light transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY 60 DAYS */}
        <section className="py-20 border-t border-border/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-accent-subtle text-accent-light text-xs font-bold font-mono">
                THE PSYCHOLOGY OF CONSISTENCY
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-text-primary tracking-tight leading-tight">
                Why 60 Days? Not 30. Not 100.
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                30 days is too short to master real full-stack architecture. 100 days leads to burnout amidst college exams. 60 days (~9 weeks) is scientifically proven as the exact duration needed to build unbreakable coding habits.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "60 Projects Built", icon: "📁" },
                { label: "60 GitHub Commits", icon: "🟢" },
                { label: "60 LinkedIn Updates", icon: "📝" },
                { label: "2 Grace Tokens", icon: "🛡️" },
              ].map((item) => (
                <div key={item.label} className="glass-panel p-5 text-center space-y-2 border-border/60">
                  <div className="text-3xl">{item.icon}</div>
                  <div className="text-xs font-bold text-text-primary">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STUDENT TESTIMONIALS */}
        <section className="py-20 border-t border-border/80 bg-bg-secondary/40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
                Built by Indian College Students
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary">
                See how daily public proof transforms campus hiring outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote: "I went from zero portfolio projects to 47 GitHub repositories. Recruiters messaged me directly on LinkedIn because of my streak.",
                  name: "Sneha Reddy",
                  college: "VIT Vellore",
                  streak: "47 Days",
                },
                {
                  quote: "The LinkedIn proof requirement forced me to document my learnings. My profile views shot up by 400% during the challenge.",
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
                  <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-text-primary">{t.name}</div>
                      <div className="text-[10px] text-text-muted">{t.college}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-streak-fire/15 border border-streak-fire/30 text-[11px] font-bold text-streak-fire">
                      🔥 {t.streak}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-24 border-t border-border/80 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-accent/15 to-transparent pointer-events-none" />
          <div className="relative max-w-3xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
              Ready to ship 60 projects?
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary max-w-lg mx-auto">
              Join 500+ Indian engineering students building their developer credibility day by day.
            </p>
            <Link
              href="/dashboard"
              id="cta-bottom-start"
              className="btn-primary-gradient inline-flex px-9 py-4 rounded-xl text-sm font-extrabold shadow-[0_0_30px_rgba(124,58,237,0.4)]"
            >
              Start The 60-Day Challenge Now →
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-border/80 py-8 bg-bg-primary text-xs text-text-muted">
          <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-accent flex items-center justify-center text-[10px] font-bold text-white">
                AB
              </div>
              <span>ABTalks 60-Day Challenge Platform &copy; 2026</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="hover:text-text-primary transition-colors">Dashboard</Link>
              <Link href="/day/12" className="hover:text-text-primary transition-colors">Day 12</Link>
              <Link href="/day/7" className="hover:text-text-primary transition-colors">Grace Tokens</Link>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
