import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { projectsData } from "@/data/projects"
import { ProjectDetailView } from "@/components/projects/project-detail-view"

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found" }

  return {
    title: project.title.en,
    description: project.subtitle.en,
  }
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params
  const index = projectsData.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()

  const project = projectsData[index]
  const prevProject = index > 0 ? projectsData[index - 1] : null
  const nextProject =
    index < projectsData.length - 1 ? projectsData[index + 1] : null

  return (
    <ProjectDetailView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  )
}
