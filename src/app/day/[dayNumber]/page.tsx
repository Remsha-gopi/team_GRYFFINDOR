import type { Metadata } from "next";
import DayClient from "./DayClient";

type PageParams = { dayNumber: string };
type PageProps = {
  params: PageParams | Promise<PageParams>;
};

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(props.params);
  const dayNumber = resolvedParams.dayNumber;
  return {
    title: `Day ${dayNumber} — ABTalks 60-Day Challenge`,
    description: `View the challenge, submit your proof of work, and track your progress for Day ${dayNumber} of the ABTalks 60-day coding challenge.`,
  };
}

export default async function DayPage(props: PageProps) {
  const resolvedParams = await Promise.resolve(props.params);
  const dayNum = parseInt(resolvedParams.dayNumber, 10);

  return <DayClient dayNumber={dayNum} />;
}
 