import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import AuthModal from "@/components/AuthModal";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ABTalks — 60-Day Coding Challenge for Indian Students",
  description:
    "Build something real every day for 60 days. Push to GitHub, post on LinkedIn, and build the portfolio that gets you hired. Join 500+ Indian college students in the ABTalks challenge.",
  keywords: [
    "coding challenge",
    "Indian students",
    "60 day challenge",
    "build in public",
    "portfolio",
    "GitHub",
    "LinkedIn",
  ],
  openGraph: {
    title: "ABTalks — 60-Day Coding Challenge",
    description:
      "Build something real every day for 60 days. The coding challenge that gets Indian students hired.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh flex flex-col antialiased">
        <AuthProvider>
          {children}
          <AuthModal />
        </AuthProvider>
      </body>
    </html>
  );
}
