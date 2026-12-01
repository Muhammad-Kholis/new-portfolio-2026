import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getProjectCategorySlug, projectsData } from "@/data/projects"
import { ProjectDetailView } from "@/components/projects/project-detail-view"

interface NestedProjectDetailPageProps {
  params: Promise<{ slug: string; projectSlug: string }>
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: getProjectCategorySlug(project.discipline),
    projectSlug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: NestedProjectDetailPageProps): Promise<Metadata> {
  const { slug, projectSlug } = await params
  const project = projectsData.find(
    (p) =>
      p.slug === projectSlug &&
      getProjectCategorySlug(p.discipline) === slug
  )
  if (!project) return { title: "Project Not Found" }

  return {
    title: project.title.en,
    description: project.subtitle.en,
  }
}

export default async function NestedProjectDetailPage({
  params,
}: NestedProjectDetailPageProps) {
  const { slug, projectSlug } = await params
  const index = projectsData.findIndex(
    (p) =>
      p.slug === projectSlug &&
      getProjectCategorySlug(p.discipline) === slug
  )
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
