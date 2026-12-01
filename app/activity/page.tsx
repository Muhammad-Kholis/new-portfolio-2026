import type { Metadata } from "next"
import { ActivityView } from "@/components/activity/activity-view"

export const metadata: Metadata = {
  title: "Activity & Documentation",
  description:
    "Organization activities, national hackathon highlights, photo documentation, and verified certificates.",
}

export default function ActivityPage() {
  return <ActivityView />
}
