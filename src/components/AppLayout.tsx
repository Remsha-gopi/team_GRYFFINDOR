"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: "🏠", active: pathname === "/dashboard" },
    { href: "/day/12", label: "Today", icon: "📅", badge: "12", active: pathname.startsWith("/day/") },
    { href: "/dashboard", label: "Challenges", icon: "🎯" },
    { href: "/dashboard", label: "Streaks", icon: "🔥" },
    { href: "/dashboard", label: "Progress", icon: "📊" },
    { href: "/dashboard", label: "Leaderboard", icon: "🏆" },
    { href: "/dashboard", label: "Community", icon: "👥" },
    { href: "/", label: "Resources", icon: "📖", active: pathname === "/" },
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col md:flex-row overflow-x-hidden">
      {/* LEFT SIDEBAR (Desktop) */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 w-64 h-screen bg-bg-secondary/95 backdrop-blur-2xl border-r border-border flex flex-col justify-between p-4 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="flex items-center justify-between px-2">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-dark via-accent to-secondary-pink flex items-center justify-center text-white font-extrabold text-base shadow-[0_0_20px_rgba(139,92,246,0.5)] group-hover:scale-105 transition-transform">
                AB
              </div>
              <span className="font-extrabold text-lg text-text-primary tracking-tight">
                ABTalks
              </span>
            </Link>

            {/* Mobile close btn */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-text-muted hover:text-text-primary p-1"
            >
              ✕
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  item.active
                    ? "bg-accent text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="px-2 py-0.5 rounded-md bg-accent-dark text-white font-mono text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="space-y-4">
          {/* Rocket Upgrade Banner (Matching Screenshot) */}
          <div className="relative glass-panel p-4 overflow-hidden border-accent/30 bg-gradient-to-b from-accent-subtle/30 to-bg-tertiary/60">
            <div className="flex items-start justify-between">
              <div className="text-2xl animate-float">🚀</div>
              <span className="text-[10px] font-mono font-bold text-accent-light px-2 py-0.5 rounded bg-accent/20">
                PRO
              </span>
            </div>
            <h4 className="text-xs font-bold text-text-primary mt-2">Level up your skills</h4>
            <p className="text-[10px] text-text-muted mt-0.5 leading-tight">
              Stay consistent and unlock new badges!
            </p>
            <Link
              href="/dashboard"
              className="mt-3 block w-full text-center py-2 rounded-lg bg-accent/20 border border-accent/40 text-accent-light text-[11px] font-bold hover:bg-accent hover:text-white transition-all"
            >
              Explore Badges →
            </Link>
          </div>

          {/* User Profile Mini Card */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-bg-tertiary/60 border border-border">
            <div className="w-8 h-8 rounded-full bg-accent/30 border border-accent/50 flex items-center justify-center text-xs font-bold text-accent-light font-mono">
              AM
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-text-primary truncate">Arjun Mehta</div>
              <div className="text-[10px] text-text-muted truncate">Full-Stack Track</div>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-400">18%</span>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 h-16 bg-bg-primary/80 backdrop-blur-xl border-b border-border/80 px-4 sm:px-6 flex items-center justify-between">
          {/* Mobile hamburger & Search bar */}
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg bg-bg-tertiary text-text-secondary hover:text-text-primary"
            >
              ☰
            </button>

            {/* Search Input matching Screenshot */}
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted text-xs">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-9 pr-8 rounded-xl bg-bg-secondary border border-border text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-all font-mono"
              />
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[10px] font-mono text-text-muted border-l border-border pl-2 my-1.5">
                ⌘K
              </span>
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Tokens Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-subtle border border-accent/30 text-xs font-bold text-accent-light">
              <span>🪙</span>
              <span>12 Tokens</span>
            </div>

            {/* Notifications */}
            <button className="relative w-9 h-9 rounded-xl bg-bg-secondary border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors">
              <span>🔔</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary-pink animate-pulse" />
            </button>

            {/* Profile Pill */}
            <div className="hidden sm:flex items-center gap-2 p-1 pl-2.5 rounded-full bg-bg-secondary border border-border">
              <div className="text-xs font-bold text-text-primary">Arjun Mehta</div>
              <div className="px-2 py-0.5 rounded-full bg-streak-fire/20 text-streak-fire text-[10px] font-bold flex items-center gap-1">
                <span>Day 12 Streak</span>
                <span>🔥</span>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
