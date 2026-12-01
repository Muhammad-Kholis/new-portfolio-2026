"use client"

import Image from "next/image"
import Link from "next/link"
import { IconArrowRight } from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { projectsData } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"

export function FeaturedProjects() {
  const { t } = useLanguage()
  const featured = projectsData.filter((p) => p.featured).slice(0, 4)

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {featured.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
              <Image
                src={project.coverImage}
                alt={t(project.title)}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="text-[11px] font-medium">
                  {t(uiDictionary.disciplines[project.discipline])}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {project.year}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground group-hover:underline">
                  {t(project.title)}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {t(project.subtitle)}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
