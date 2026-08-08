"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/day/12", label: "Today" },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-border safe-bottom">
      <div className="max-w-5xl mx-auto px-[var(--spacing-page)] h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-[var(--radius-md)] gradient-bg flex items-center justify-center text-white font-bold text-sm shadow-accent transition-transform group-hover:scale-105">
            AB
          </div>
          <span className="font-bold text-lg text-text-primary tracking-tight">
            ABTalks
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-[var(--radius-md)] text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-accent-subtle text-accent-light"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-11 h-11 flex items-center justify-center rounded-[var(--radius-md)] hover:bg-bg-hover transition-colors"
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          <div className="flex flex-col gap-1.5 w-5">
            <span
              className={`h-0.5 w-full bg-text-secondary rounded transition-all ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-text-secondary rounded transition-all ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-text-secondary rounded transition-all ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border animate-slide-up">
          <div className="px-[var(--spacing-page)] py-3 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-[var(--radius-md)] text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-accent-subtle text-accent-light"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
