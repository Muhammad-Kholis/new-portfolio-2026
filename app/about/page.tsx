import type { Metadata } from "next"
import { AboutView } from "@/components/about/about-view"

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, work experience, education, gear & workstation, and certifications.",
}

export default function AboutPage() {
  return <AboutView />
}
