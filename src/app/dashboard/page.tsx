import type { Metadata } from "next";
import DashboardClient from "./DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard — ABTalks 60-Day Challenge",
  description:
    "Track your streak, view today's challenge, and monitor your 60-day coding challenge progress.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
