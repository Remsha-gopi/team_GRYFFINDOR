import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background gradient orbs */}
          <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] max-w-[500px] max-h-[500px] rounded-full bg-accent/8 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full bg-streak-fire/6 blur-[80px] pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-[var(--spacing-page)] pt-16 pb-20 md:pt-24 md:pb-28">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-full)] border border-border bg-bg-secondary/60 backdrop-blur-sm mb-6 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
              </span>
              <span className="text-xs font-medium text-text-secondary">
                Batch 4 is live — 500+ students enrolled
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-5">
              <span className="text-text-primary">Build something real.</span>
              <br />
              <span className="text-text-primary">Every day.</span>
              <br />
              <span className="gradient-text">For 60 days.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base md:text-lg text-text-secondary max-w-lg mb-8 leading-relaxed">
              The coding challenge that turns Indian college students into
              developers recruiters actually notice. Ship daily. Build a real
              portfolio. Prove your consistency publicly.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <Link
                href="/dashboard"
                id="cta-start-challenge"
                className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] gradient-bg text-white font-semibold text-sm shadow-accent hover:shadow-elevated hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Start Your Challenge
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
              <Link
                href="/day/12"
                id="cta-see-example"
                className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] border border-border bg-bg-secondary text-text-secondary font-semibold text-sm hover:bg-bg-hover hover:text-text-primary active:scale-[0.98] transition-all"
              >
                See a Challenge Day
              </Link>
            </div>

            {/* Live Stats */}
            <div className="flex flex-wrap gap-6 md:gap-10">
              {[
                { value: "500+", label: "Students" },
                { value: "40+", label: "Colleges" },
                { value: "12K+", label: "Commits" },
                { value: "92%", label: "Completion Rate" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-bold text-text-primary">
                    {stat.value}
                  </span>
                  <span className="text-xs text-text-muted font-medium mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-t border-border bg-bg-secondary/30">
          <div className="max-w-5xl mx-auto px-[var(--spacing-page)] py-16 md:py-24">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
                How It Works
              </h2>
              <p className="text-sm text-text-secondary max-w-md mx-auto">
                Three steps. Sixty days. One portfolio that speaks for itself.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: "01",
                  icon: "🎯",
                  title: "Pick Your Track",
                  description:
                    "Choose Full-Stack, Frontend, Backend, or Data Science. Each track has a curated sequence of 60 daily projects — designed to build real, compounding skills.",
                },
                {
                  step: "02",
                  icon: "💻",
                  title: "Build & Ship Daily",
                  description:
                    "Every day, you get a new challenge. Build it, push a commit to GitHub, and share your progress on LinkedIn. Each project takes 1-3 hours — enough to stretch, not enough to burn out.",
                },
                {
                  step: "03",
                  icon: "🚀",
                  title: "Stand Out to Recruiters",
                  description:
                    "After 60 days, you'll have 60 GitHub repos, 60 LinkedIn posts, and a streak that proves consistency. That's the portfolio that gets you shortlisted — not another certificate.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-6 hover:border-border-accent transition-colors group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-bold text-accent tracking-wider uppercase">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-light transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why 60 Days */}
        <section className="border-t border-border">
          <div className="max-w-5xl mx-auto px-[var(--spacing-page)] py-16 md:py-24">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-6">
                Why 60 days — not 30, not 100?
              </h2>

              <div className="space-y-6 text-text-secondary text-sm leading-relaxed">
                <p>
                  <strong className="text-text-primary">30 days isn&apos;t enough.</strong>{" "}
                  You&apos;re just getting comfortable by day 30. You haven&apos;t hit the hard
                  problems yet. You haven&apos;t learned to push through the days when
                  motivation disappears and discipline takes over.
                </p>
                <p>
                  <strong className="text-text-primary">100 days is too long.</strong>{" "}
                  Burnout is real, especially when you&apos;re balancing college
                  coursework, internships, and life. 100 days turns a challenge
                  into a chore. Dropout rates spike after day 60 in every public
                  challenge we&apos;ve studied.
                </p>
                <p>
                  <strong className="text-text-primary">60 days is the sweet spot.</strong>{" "}
                  Long enough to build real skills and a meaningful portfolio.
                  Short enough to stay motivated and finish. Research shows it
                  takes ~66 days to form a lasting habit — we&apos;re building yours.
                </p>
              </div>

              {/* Proof blocks */}
              <div className="grid grid-cols-2 gap-3 mt-8">
                {[
                  { emoji: "📁", label: "60 projects in your portfolio" },
                  { emoji: "🟢", label: "60 green squares on GitHub" },
                  { emoji: "📝", label: "60 LinkedIn posts building your brand" },
                  { emoji: "🏆", label: "1 streak proving your consistency" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-2.5 p-3 rounded-[var(--radius-md)] bg-bg-secondary border border-border"
                  >
                    <span className="text-lg mt-0.5">{item.emoji}</span>
                    <span className="text-xs text-text-secondary leading-snug">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="border-t border-border bg-bg-secondary/30">
          <div className="max-w-5xl mx-auto px-[var(--spacing-page)] py-16 md:py-24">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 text-center">
              Students Are Shipping
            </h2>
            <p className="text-sm text-text-secondary text-center mb-10 max-w-md mx-auto">
              Real students. Real commits. Real offers. Here&apos;s what happens when
              you show up every day for 60 days.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  name: "Sneha Reddy",
                  college: "VIT Vellore",
                  initials: "SR",
                  quote:
                    "I went from 'I can\'t build anything from scratch' to having 47 complete projects on GitHub. Three companies reached out to me on LinkedIn during the challenge.",
                  stat: "47-day streak",
                },
                {
                  name: "Rahul Gupta",
                  college: "NIT Trichy",
                  initials: "RG",
                  quote:
                    "The daily posting habit on LinkedIn changed everything. My profile views went from 50/week to 2,000/week. Got my first internship offer on Day 38.",
                  stat: "60-day streak",
                },
                {
                  name: "Ananya Iyer",
                  college: "IIIT Hyderabad",
                  initials: "AI",
                  quote:
                    "Day 7 I wanted to quit. The grace token saved my streak. By Day 30 I couldn't imagine NOT building every day. Finished with a 58-day streak and a full-time offer.",
                  stat: "58-day streak",
                },
              ].map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-[var(--radius-lg)] border border-border bg-bg-secondary p-5 flex flex-col"
                >
                  <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-4">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-bold">
                      {testimonial.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-text-primary">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-text-muted">
                        {testimonial.college}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-[var(--radius-full)] bg-streak-fire/10 text-streak-fire text-xs font-semibold">
                      🔥 {testimonial.stat}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border">
          <div className="max-w-5xl mx-auto px-[var(--spacing-page)] py-20 md:py-28 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Ready to build your future?
            </h2>
            <p className="text-base text-text-secondary mb-8 max-w-md mx-auto">
              60 days from now, you&apos;ll either have 60 projects in your portfolio
              — or you&apos;ll wish you&apos;d started today.
            </p>
            <Link
              href="/dashboard"
              id="cta-bottom-start"
              className="inline-flex items-center justify-center h-13 px-8 rounded-[var(--radius-md)] gradient-bg text-white font-semibold text-base shadow-accent hover:shadow-elevated hover:brightness-110 active:scale-[0.98] transition-all"
            >
              Start the 60-Day Challenge
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border">
          <div className="max-w-5xl mx-auto px-[var(--spacing-page)] py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-[var(--radius-sm)] gradient-bg flex items-center justify-center text-white font-bold text-[10px]">
                AB
              </div>
              <span className="text-sm text-text-muted">
                ABTalks © 2026. Built for builders.
              </span>
            </div>
            <div className="flex gap-6 text-xs text-text-muted">
              <span className="hover:text-text-secondary cursor-pointer transition-colors">
                About
              </span>
              <span className="hover:text-text-secondary cursor-pointer transition-colors">
                Community
              </span>
              <span className="hover:text-text-secondary cursor-pointer transition-colors">
                GitHub
              </span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
