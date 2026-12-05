"use client"

import Image from "next/image"
import Link from "next/link"
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { getProjectHref, projectsData } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function FeaturedProjects() {
  const { t } = useLanguage()
  const featured = projectsData.filter((p) => p.featured).slice(0, 4)
  const [heroProject, ...restProjects] = featured

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {t(uiDictionary.home.featuredTitle)}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t(uiDictionary.home.featuredSubtitle)}
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
        >
          <span>{t(uiDictionary.home.viewAllProjects)}</span>
          <IconArrowRight className="size-3.5" stroke={1.75} />
        </Link>
      </div>

      {/* Hero Featured Card */}
      {heroProject && (
        <Link
          href={getProjectHref(heroProject)}
          className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-foreground/25 md:grid-cols-12"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted/40 md:col-span-7 md:aspect-auto md:min-h-[260px] md:border-r md:border-b-0">
            <Image
              src={heroProject.coverImage}
              alt={t(heroProject.title)}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className={
                heroProject.discipline === "design" ||
                heroProject.discipline === "photography"
                  ? "object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                  : "object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              }
            />
          </div>
          <div className="flex flex-col justify-between space-y-4 p-6 md:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="text-[11px]">
                  {t(uiDictionary.disciplines[heroProject.discipline])}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {heroProject.year}
                </span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline">
                {t(heroProject.title)}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t(heroProject.overview)}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex flex-wrap gap-1.5">
                {heroProject.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <IconArrowUpRight
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                stroke={1.75}
              />
            </div>
          </div>
        </Link>
      )}

      {/* Secondary Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {restProjects.map((project, idx) => (
          <Link
            key={project.slug}
            href={getProjectHref(project)}
            className={cn(
              "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-foreground/25",
              idx === 0 && restProjects.length === 2 && "md:col-span-2"
            )}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted/40">
              <Image
                src={project.coverImage}
                alt={t(project.title)}
                fill
                sizes={
                  idx === 0 && restProjects.length === 2
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className={
                  project.discipline === "design" ||
                  project.discipline === "photography"
                    ? "object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    : "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                }
              />
            </div>

            <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-[11px]">
                    {t(uiDictionary.disciplines[project.discipline])}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-foreground group-hover:underline">
                  {t(project.title)}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {t(project.subtitle)}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
