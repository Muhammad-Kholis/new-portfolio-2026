import { Suspense } from "react"
import type { Metadata } from "next"
import { ProjectsCatalog } from "@/components/projects/projects-catalog"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Multi-disciplinary portfolio projects across IT & Programming, Design, Video Editing, Photography, and Videography.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Muhammad Kholis",
    description:
      "Multi-disciplinary portfolio projects across IT & Programming, Design, Video Editing, Photography, and Videography.",
    url: "/projects",
  },
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="py-12 text-sm text-muted-foreground">Loading projects...</div>}>
      <ProjectsCatalog />
    </Suspense>
  )
}
