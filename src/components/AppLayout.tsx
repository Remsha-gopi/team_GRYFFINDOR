"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { user, logout, openAuthModal, selectedProfileIndex, selectProfile } = useAuth();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeDomain = user?.domain || "Web Development";
  const userInitials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "ST";

  const currentDay = user?.currentDay ?? 1;
  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: "🏠", active: pathname === "/dashboard" },
    { href: `/day/${currentDay}`, label: "Today", icon: "📅", badge: `${currentDay}`, active: pathname.startsWith("/day/") },
    { href: "/challenges", label: "Challenges", icon: "🎯", active: pathname === "/challenges" },
    { href: "/dashboard", label: "Streaks", icon: "🔥", active: false },
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col md:flex-row overflow-x-hidden">
      {/* MOBILE BACKDROP OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden transition-opacity"
        />
      )}

      {/* LEFT SIDEBAR (Desktop / Mobile Drawer) */}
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
              className="md:hidden text-text-muted hover:text-text-primary min-w-[44px] min-h-[44px] flex items-center justify-center text-base"
              aria-label="Close Navigation"
            >
              ✕
            </button>
          </div>

          {/* Domain Track Pill */}
          <div className="px-3 py-2 rounded-xl bg-accent-subtle/50 border border-accent/30 text-xs font-semibold text-accent-light flex items-center justify-between min-h-[40px]">
            <span className="truncate">{activeDomain}</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between px-3.5 min-h-[44px] rounded-xl text-xs font-semibold transition-all ${
                  item.active
                    ? "bg-accent text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs font-bold">{item.label}</span>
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
          {/* Rocket Upgrade / Certificate Banner */}
          {user && (user.completedDays?.length === 60 || user.currentDay === 60) ? (
            <div className="relative glass-panel p-4 overflow-hidden border-amber-500/40 bg-gradient-to-b from-amber-500/20 via-bg-tertiary/80 to-accent-subtle/30 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              <div className="flex items-start justify-between">
                <div className="text-2xl animate-bounce">🎓</div>
                <span className="text-[10px] font-mono font-bold text-amber-300 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                  COMPLETED
                </span>
              </div>
              <h4 className="text-xs font-extrabold text-amber-300 mt-2">You did it! 🎉</h4>
              <p className="text-[10px] text-text-secondary mt-0.5 leading-tight font-medium">
                Claim your certificate of completion.
              </p>
              <Link
                href="/certificate"
                className="mt-3 block w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-[11px] uppercase tracking-wider hover:brightness-110 active:scale-98 transition-all shadow-[0_4px_15px_rgba(245,158,11,0.3)] cursor-pointer"
              >
                Collect Your Consistency Badge →
              </Link>
            </div>
          ) : (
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
          )}

          {/* User Profile Mini Card */}
          {user ? (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-bg-tertiary/60 border border-border">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-accent/30 border border-accent/50 flex items-center justify-center text-xs font-bold text-accent-light font-mono flex-shrink-0">
                  {userInitials}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-text-primary truncate">{user.name}</div>
                  <div className="text-[10px] text-text-muted truncate">{user.college}</div>
                </div>
              </div>

              <button
                onClick={logout}
                title="Sign Out"
                className="text-text-muted hover:text-rose-400 text-xs p-1 cursor-pointer transition-colors"
              >
                🚪
              </button>
            </div>
          ) : (
            <button
              onClick={() => openAuthModal("signin")}
              className="w-full py-2.5 rounded-xl bg-accent/20 border border-accent/40 text-accent-light text-xs font-bold hover:bg-accent hover:text-white transition-all"
            >
              Sign In / Sign Up →
            </button>
          )}
        </div>
      </aside>

      {/* RIGHT MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 bg-bg-primary/95 backdrop-blur-xl border-b border-border/80 px-3 sm:px-6 py-2.5 md:py-0 md:h-16 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          {/* MOBILE ROW 1 / DESKTOP LEFT SECTION */}
          <div className="flex items-center justify-between md:justify-start gap-2.5 w-full md:w-auto">
            <div className="flex items-center gap-2 flex-1 md:flex-initial min-w-0">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden min-w-[44px] min-h-[44px] rounded-xl bg-bg-tertiary text-text-secondary hover:text-text-primary flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Open Navigation"
              >
                ☰
              </button>

              {/* PREVIEW AS SWITCHER DROPDOWN */}
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-bg-secondary border border-accent/40 shadow-sm min-h-[44px] flex-1 md:flex-initial min-w-0">
                <span className="text-xs shrink-0">👁️</span>
                <label htmlFor="preview-as-select" className="text-[10px] font-extrabold uppercase tracking-wider text-accent-light shrink-0 hidden sm:inline">
                  Preview as:
                </label>
                <select
                  id="preview-as-select"
                  value={selectedProfileIndex}
                  onChange={(e) => selectProfile(Number(e.target.value))}
                  className="bg-transparent text-xs font-bold text-text-primary focus:outline-none cursor-pointer py-1 pr-1 font-mono rounded w-full md:w-auto truncate"
                >
                  <option value={0} className="bg-bg-primary text-text-primary">
                    Mugil (Day 12 - In Progress)
                  </option>
                  <option value={1} className="bg-bg-primary text-text-primary">
                    Lokesh (Day 60 - Completed)
                  </option>
                  <option value={2} className="bg-bg-primary text-text-primary">
                    New Student (Day 1 - Empty)
                  </option>
                </select>
              </div>
            </div>

            {/* User Avatar Mini (Mobile Row 1) */}
            <div className="md:hidden w-9 h-9 rounded-full bg-accent/30 border border-accent/50 flex items-center justify-center text-xs font-bold text-accent-light font-mono shrink-0">
              {userInitials}
            </div>
          </div>

          {/* DESKTOP SEARCH BAR */}
          <div className="relative w-full hidden md:block max-w-xs">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted text-xs">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search prompt..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-8 rounded-xl bg-bg-secondary border border-border text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-all font-mono"
            />
          </div>

          {/* MOBILE ROW 2 / DESKTOP RIGHT ACTION ICONS */}
          <div className="flex items-center justify-between md:justify-end gap-2 w-full md:w-auto shrink-0">
            {/* Tokens Pill */}
            <div className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 md:py-1.5 rounded-xl md:rounded-full bg-accent-subtle/80 border border-accent/30 text-xs font-bold text-accent-light min-h-[40px] md:min-h-0">
              <span>🪙</span>
              <span>{user ? `${user.graceTokensRemaining} Tokens` : "2 Tokens"}</span>
            </div>

            {/* Streak Pill */}
            <div className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 md:py-1.5 rounded-xl md:rounded-full bg-streak-fire/20 border border-streak-fire/30 text-streak-fire text-xs font-bold min-h-[40px] md:min-h-0">
              <span>🔥</span>
              <span>{user ? `${user.streak} Streak` : "0 Streak"}</span>
            </div>

            {/* User Avatar Mini (Desktop) */}
            <div className="hidden md:flex w-8 h-8 rounded-full bg-accent/30 border border-accent/50 items-center justify-center text-xs font-bold text-accent-light font-mono shrink-0">
              {userInitials}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 min-w-0 pb-20 md:pb-0">
          {children}
        </main>

        {/* PERSISTENT MOBILE BOTTOM TAB BAR */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-bg-secondary/95 backdrop-blur-2xl border-t border-border/80 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_25px_rgba(0,0,0,0.5)]">
          {navItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className={`flex flex-col items-center justify-center min-h-[48px] min-w-[64px] px-2 py-1 rounded-xl transition-all ${
                item.active
                  ? "text-accent-light font-extrabold bg-accent/15"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              <div className="relative text-base leading-none">
                <span>{item.icon}</span>
                {item.badge && (
                  <span className="absolute -top-1.5 -right-3 px-1 py-0.2 rounded-full bg-accent text-white font-mono text-[8px] font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold mt-1 tracking-tight">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
