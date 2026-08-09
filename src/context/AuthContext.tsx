"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { User, Domain } from "@/lib/types";
import demoUsersData from "@/data/users.json";

const STORAGE_KEY = "abtalks_selected_profile_index";

export const mockProfiles: User[] = demoUsersData as User[];

interface AuthContextType {
  user: User;
  profiles: User[];
  selectedProfileIndex: number;
  selectProfile: (index: number) => void;
  // Legacy stubs to preserve interface compatibility
  isAuthenticated: boolean;
  login: (email: string, password?: string) => void;
  signup: (data: {
    name: string;
    email: string;
    password?: string;
    college: string;
    domain: Domain;
  }) => void;
  logout: () => void;
  isAuthModalOpen: boolean;
  authModalMode: "signin" | "signup";
  openAuthModal: (mode?: "signin" | "signup") => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [selectedProfileIndex, setSelectedProfileIndex] = useState<number>(0);

  // Load selected profile index from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const idx = parseInt(stored, 10);
        if (!isNaN(idx) && idx >= 0 && idx < mockProfiles.length) {
          setSelectedProfileIndex(idx);
        }
      }
    } catch {
      setSelectedProfileIndex(0);
    }
  }, []);

  const selectProfile = (index: number) => {
    if (index >= 0 && index < mockProfiles.length) {
      setSelectedProfileIndex(index);
      try {
        localStorage.setItem(STORAGE_KEY, index.toString());
      } catch {
        // ignore storage errors
      }
    }
  };

  const activeUser = mockProfiles[selectedProfileIndex] || mockProfiles[0];

  return (
    <AuthContext.Provider
      value={{
        user: activeUser,
        profiles: mockProfiles,
        selectedProfileIndex,
        selectProfile,
        isAuthenticated: true,
        login: () => {},
        signup: () => {},
        logout: () => {},
        isAuthModalOpen: false,
        authModalMode: "signin",
        openAuthModal: () => {},
        closeAuthModal: () => {},
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
