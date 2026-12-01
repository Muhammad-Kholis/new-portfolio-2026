import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"

import { uiDictionary } from "@/data/i18n"
import { getProjectHref, projectsData } from "@/data/projects"
import { ProjectsCatalog } from "@/components/projects/projects-catalog"

const categorySlugs = ["it", "design", "editing", "photography"] as const
type CategorySlug = (typeof categorySlugs)[number]

function isCategorySlug(slug: string): slug is CategorySlug {
  return (categorySlugs as readonly string[]).includes(slug)
}

interface ProjectCategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return categorySlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProjectCategoryPageProps): Promise<Metadata> {
  const { slug } = await params

  if (isCategorySlug(slug)) {
    const label = uiDictionary.disciplines[slug].en
    return {
      title: `Projects — ${label}`,
      description: `Portfolio projects in ${label} by Muhammad Kholis.`,
      alternates: { canonical: `/projects/${slug}` },
      openGraph: {
        title: `Projects — ${label} | Muhammad Kholis`,
        description: `Portfolio projects in ${label} by Muhammad Kholis.`,
        url: `/projects/${slug}`,
      },
    }
  }

  const project = projectsData.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found" }

  return {
    title: project.title.en,
    description: project.subtitle.en,
    keywords: project.tags,
    alternates: { canonical: getProjectHref(project) },
    openGraph: {
      title: project.title.en,
      description: project.subtitle.en,
      url: getProjectHref(project),
      images: [{ url: project.coverImage, alt: project.title.en }],
    },
  }
}

export default async function ProjectCategoryPage({
  params,
}: ProjectCategoryPageProps) {
  const { slug } = await params

  if (isCategorySlug(slug)) {
    return (
      <Suspense
        fallback={
          <div className="py-12 text-sm text-muted-foreground">
            Loading projects...
          </div>
        }
      >
        <ProjectsCatalog initialDiscipline={slug} />
      </Suspense>
    )
  }

  const project = projectsData.find((p) => p.slug === slug)
  if (!project) notFound()

  redirect(getProjectHref(project))
}
