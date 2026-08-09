"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import type { Domain } from "@/lib/types";

export default function AuthModal() {
  const { isAuthModalOpen, authModalMode, closeAuthModal, openAuthModal, login, signup } = useAuth();
  const router = useRouter();

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");

  // Sign Up Form State
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpCollege, setSignUpCollege] = useState("");
  const [signUpDomain, setSignUpDomain] = useState<Domain>("Web Development");

  if (!isAuthModalOpen) return null;

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(signInEmail || "arjun@bits-pilani.ac.in", signInPassword || "password123");
    closeAuthModal();
    router.push("/dashboard");
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signup({
      name: signUpName || "Student Challenger",
      email: signUpEmail || "student@college.edu.in",
      password: signUpPassword || "password123",
      college: signUpCollege || "Indian Engineering College",
      domain: signUpDomain || "Web Development",
    });
    closeAuthModal();
    router.push("/dashboard");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md glass-panel p-6 sm:p-8 border-accent/40 bg-bg-secondary/95 shadow-[0_0_50px_rgba(139,92,246,0.3)] space-y-6 animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 text-text-muted hover:text-text-primary p-1 text-sm font-mono"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent-dark via-accent to-secondary-pink text-white font-extrabold text-lg shadow-[0_0_20px_rgba(139,92,246,0.5)] mb-2">
            AB
          </div>
          <h2 className="text-xl font-extrabold text-text-primary tracking-tight">
            {authModalMode === "signin" ? "Welcome Back to ABTalks" : "Join the 60-Day Challenge"}
          </h2>
          <p className="text-xs text-text-secondary">
            {authModalMode === "signin"
              ? "Sign in to continue your daily coding streak."
              : "Pick your track, build daily, and ship public proof."}
          </p>
        </div>

        {/* SIGN IN FORM */}
        {authModalMode === "signin" ? (
          <form onSubmit={handleSignInSubmit} className="space-y-4">
            {/* DEMO QUICK ACCESS BOX */}
            <div className="p-3 rounded-xl bg-accent-subtle/30 border border-accent/30 space-y-2">
              <div className="text-[10px] font-bold text-accent-light uppercase tracking-wider flex items-center justify-between">
                <span>⚡ Quick Demo Credentials</span>
                <span className="text-text-muted font-normal">Select to auto-login</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    login("mugil@demo.com", "mugil123");
                    closeAuthModal();
                    router.push("/dashboard");
                  }}
                  className="p-2.5 rounded-xl bg-bg-primary/90 hover:bg-accent/20 border border-accent/40 text-left transition-all cursor-pointer group"
                >
                  <div className="text-xs font-bold text-text-primary group-hover:text-accent-light">
                    Mugil &bull; Day 12
                  </div>
                  <div className="text-[10px] text-text-muted font-mono mt-0.5">
                    mugil@demo.com / mugil123
                  </div>
                  <div className="text-[9px] text-secondary-pink font-semibold mt-1">
                    Web Dev (In-Progress)
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    login("lokesh@demo.com", "lokesh123");
                    closeAuthModal();
                    router.push("/dashboard");
                  }}
                  className="p-2.5 rounded-xl bg-bg-primary/90 hover:bg-amber-500/20 border border-amber-500/40 text-left transition-all cursor-pointer group"
                >
                  <div className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    <span>Lokesh</span>
                    <span>🎉</span>
                  </div>
                  <div className="text-[10px] text-text-muted font-mono mt-0.5">
                    lokesh@demo.com / lokesh123
                  </div>
                  <div className="text-[9px] text-amber-300 font-semibold mt-1">
                    Python (Completed 60/60)
                  </div>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="mugil@demo.com or lokesh@demo.com"
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent transition-all font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent transition-all font-mono"
              />
            </div>

            <button
              type="submit"
              className="btn-primary-gradient w-full h-11 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(139,92,246,0.5)] cursor-pointer"
            >
              Sign In →
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => openAuthModal("signup")}
                className="text-xs text-text-secondary hover:text-accent-light transition-colors"
              >
                Don&apos;t have an account? <span className="font-bold text-accent-light underline">Sign Up</span>
              </button>
            </div>
          </form>
        ) : (
          /* SIGN UP FORM */
          <form onSubmit={handleSignUpSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Arjun Mehta"
                value={signUpName}
                onChange={(e) => setSignUpName(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="arjun@college.edu.in"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent transition-all font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                College / University
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BITS Pilani / VIT Vellore"
                value={signUpCollege}
                onChange={(e) => setSignUpCollege(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent transition-all"
              />
            </div>

            {/* DOMAIN SELECTION (REQUIRED SINGLE SELECT WITH 5 DOMAIN OPTIONS) */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-accent-light">
                Select Your Challenge Domain *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: "Web Development", label: "🌐 Web Dev" },
                  { id: "AI/ML", label: "🤖 AI/ML" },
                  { id: "Python", label: "🐍 Python" },
                  { id: "DSA & Problem Solving", label: "⚡ DSA" },
                  { id: "Backend Development", label: "⚙️ Backend" },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSignUpDomain(d.id as Domain)}
                    className={`py-2 px-1 rounded-xl text-[11px] font-bold transition-all border cursor-pointer text-center ${
                      signUpDomain === d.id
                        ? "bg-accent border-accent text-white shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                        : "bg-bg-primary border-border text-text-muted hover:border-border-hover hover:text-text-primary"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-border bg-bg-primary text-text-primary text-xs placeholder:text-text-muted focus:outline-none focus:border-accent transition-all font-mono"
              />
            </div>

            <button
              type="submit"
              className="btn-primary-gradient w-full h-11 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(139,92,246,0.5)] cursor-pointer mt-2"
            >
              Create Account &amp; Start Day 1 →
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => openAuthModal("signin")}
                className="text-xs text-text-secondary hover:text-accent-light transition-colors"
              >
                Already have an account? <span className="font-bold text-accent-light underline">Sign In</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
