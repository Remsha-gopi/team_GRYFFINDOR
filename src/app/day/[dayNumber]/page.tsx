import type { Metadata } from "next";
import DayClient from "./DayClient";

type PageParams = { dayNumber: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { dayNumber } = await params;
  return {
    title: `Day ${dayNumber} — ABTalks 60-Day Challenge`,
    description: `View the challenge, submit your proof of work, and track your progress for Day ${dayNumber} of the ABTalks 60-day coding challenge.`,
  };
}

export default async function DayPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { dayNumber } = await params;
  const dayNum = parseInt(dayNumber, 10);

  return <DayClient dayNumber={dayNum} />;
}
