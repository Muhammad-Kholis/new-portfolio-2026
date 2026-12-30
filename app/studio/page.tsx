import type { Metadata } from "next"
import { StudioView } from "@/components/studio/studio-view"

export const metadata: Metadata = {
  title: "Studio & Services",
  description:
    "Kholis Studio — independent digital product engineering, UI/UX design, video editing, and visual production services.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function StudioPage() {
  return <StudioView />
}
