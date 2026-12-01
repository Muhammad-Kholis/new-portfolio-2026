import type { Metadata } from "next"
import { AboutView } from "@/components/about/about-view"

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, work experience, education, gear & workstation, and certifications of Muhammad Kholis.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Muhammad Kholis",
    description:
      "Background, work experience, education, gear & workstation, and certifications.",
    url: "/about",
  },
}

export default function AboutPage() {
  return <AboutView />
}
