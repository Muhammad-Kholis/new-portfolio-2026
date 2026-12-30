import type { Metadata } from "next"
import { DashboardClientView } from "@/components/dashboard/dashboard-client-view"

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Overview of multi-disciplinary portfolio metrics, monthly output, and project archive.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function DashboardPage() {
  return <DashboardClientView />
}
