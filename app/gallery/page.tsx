import type { Metadata } from "next"
import { GalleryView } from "@/components/gallery/gallery-view"

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Documentation gallery of internships, competitions, organizations, and tech events of Muhammad Kholis.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery — Muhammad Kholis",
    description:
      "Documentation gallery of internships, competitions, organizations, and tech events.",
    url: "/gallery",
  },
}

export default function GalleryPage() {
  return <GalleryView />
}
