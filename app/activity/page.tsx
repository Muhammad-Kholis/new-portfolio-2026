import type { Metadata } from "next"
import { ActivityView } from "@/components/activity/activity-view"

export const metadata: Metadata = {
  title: "Activity",
  description:
    "Chronological timeline and documentation of work, organizations, competitions, events, and education of Muhammad Kholis.",
  alternates: { canonical: "/activity" },
  openGraph: {
    title: "Activity — Muhammad Kholis",
    description:
      "Chronological timeline and documentation of work, organizations, competitions, and events.",
    url: "/activity",
  },
}

export default function ActivityPage() {
  return <ActivityView />
}
