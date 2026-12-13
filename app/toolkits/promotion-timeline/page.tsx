import type { Metadata } from "next";
import PromotionTimelineClient from "./promotion-timeline-client";
import basepay2026 from "@/data/basepay/2026.json";

export const metadata: Metadata = {
  title: "Career Milestone Planner",
  description:
    "Calculate calendar service milestones and constant-grade pay scenarios using published pay tables.",
};

export default function Page() {
  return <PromotionTimelineClient basepay={basepay2026} />;
}
