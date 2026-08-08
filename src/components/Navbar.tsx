"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Overview" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/day/12", label: "Today's Challenge" },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-border/80 rounded-none bg-bg-primary/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand & Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-dark via-accent to-secondary-pink flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(124,58,237,0.4)] group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all">
              AB
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base text-text-primary tracking-tight group-hover:text-accent-light transition-colors">
                ABTalks
              </span>
              <span className="text-[10px] font-medium text-text-muted tracking-wider uppercase">
                60-Day Challenge
              </span>
            </div>
          </Link>

          {/* Batch Status Pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-subtle border border-accent/20 text-xs font-medium text-accent-light">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            Batch 4 Live
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-bg-secondary/70 p-1 rounded-full border border-border">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-hover/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* User Pill / Quick Action */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-3.5 py-1.5 rounded-lg border border-border bg-bg-secondary hover:bg-bg-hover text-xs font-medium text-text-secondary hover:text-text-primary transition-all flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-streak-fire animate-pulse" />
            <span>Streak: 10d</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-bg-secondary text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Toggle navigation menu"
          id="mobile-menu-toggle"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg-primary/95 backdrop-blur-2xl animate-slide-up px-4 py-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-accent/20 text-accent-light border border-accent/30 font-semibold"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
