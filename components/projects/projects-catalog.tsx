"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { IconArrowUpRight, IconSearch, IconX } from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import {
  getProjectHref,
  projectsData,
  type Discipline,
  type Project,
} from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type DisciplineFilter = "all" | Discipline

const filters: DisciplineFilter[] = [
  "all",
  "it",
  "design",
  "editing",
  "photography",
]

function getProjectTimestamp(project: Project): number {
  if (project.period?.en) {
    const parsed = Date.parse(project.period.en)
    if (!Number.isNaN(parsed)) return parsed
  }
  return Date.UTC(project.year, 0, 1)
}

function getProjectStack(project: Project): string[] {
  if (project.discipline === "it") return project.techStack
  if (project.discipline === "design") return project.deliverables
  if (project.discipline === "editing" || project.discipline === "videography") {
    return project.software
  }
  return project.tags
}

function ProjectTimelineCard({ project }: { project: Project }) {
  const { t } = useLanguage()
  const stack = getProjectStack(project)

  return (
    <Link
      href={getProjectHref(project)}
      className="group flex flex-col gap-5 p-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:p-5"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border border-border bg-muted/40 sm:w-56 md:w-64">
        <Image
          src={project.coverImage}
          alt={t(project.title)}
          fill
          sizes="(max-width: 640px) 100vw, 256px"
          className={
            project.discipline === "design" ||
            project.discipline === "photography"
              ? "object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
              : "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          }
        />
      </div>

      <div className="min-w-0 flex-1 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              {project.client} • {project.period ? t(project.period) : project.year}
            </p>
            <h3 className="text-base font-semibold text-foreground group-hover:underline">
              {t(project.title)}
            </h3>
          </div>
          <IconArrowUpRight
            className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
            stroke={1.75}
          />
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {t(project.overview)}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {stack.slice(0, 5).map((item) => (
            <Badge
              key={item}
              variant="secondary"
              className="text-[10px] font-medium"
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  )
}

export function ProjectsCatalog({
  initialDiscipline,
}: {
  initialDiscipline?: DisciplineFilter
} = {}) {
  const { locale, t } = useLanguage()
  const router = useRouter()
  const searchParams = useSearchParams()
  const queryParam = searchParams.get("discipline") as DisciplineFilter | null

  const resolvedInitial =
    initialDiscipline && filters.includes(initialDiscipline)
      ? initialDiscipline
      : queryParam && filters.includes(queryParam)
        ? queryParam
        : "all"

  const [activeFilter, setActiveFilter] =
    React.useState<DisciplineFilter>(resolvedInitial)
  const [query, setQuery] = React.useState("")

  const handleFilterClick = (key: DisciplineFilter) => {
    setActiveFilter(key)
    router.push(key === "all" ? "/projects" : `/projects/${key}`, {
      scroll: false,
    })
  }

  const featuredProjects = React.useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return projectsData.filter((project) => {
      const matchesDiscipline =
        activeFilter === "all" ||
        (activeFilter === "editing"
          ? project.discipline === "editing" ||
            project.discipline === "videography"
          : project.discipline === activeFilter)
      if (!matchesDiscipline) return false
      if (!q) return true

      const haystack = [
        project.title.en,
        project.title.id,
        project.subtitle.en,
        project.subtitle.id,
        project.client,
        String(project.year),
        project.period?.en ?? "",
        project.period?.id ?? "",
        ...project.tags,
        ...getProjectStack(project),
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [activeFilter, query])

  const groupedByYear = React.useMemo(() => {
    const groups = new Map<number, Project[]>()
    const sorted = [...filtered].sort(
      (a, b) => getProjectTimestamp(b) - getProjectTimestamp(a)
    )

    for (const project of sorted) {
      const list = groups.get(project.year) ?? []
      list.push(project)
      groups.set(project.year, list)
    }

    return Array.from(groups.entries()).sort((a, b) => b[0] - a[0])
  }, [filtered])

  const years = projectsData.map((p) => p.year)
  const minYear = Math.min(...years)
  const maxYear = Math.max(...years)
  const activeClientsCount = new Set(projectsData.map((p) => p.client)).size

  return (
    <div className="space-y-10">
      {/* Header + Compact Summary Strip */}
      <header className="space-y-5">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t(uiDictionary.projects.title)}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t(uiDictionary.projects.subtitle)}
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-xl border border-border bg-card sm:rounded-2xl">
          <div className="px-3 py-2.5 sm:px-5 sm:py-4">
            <p className="text-lg font-bold tracking-tight text-foreground sm:text-2xl">
              {projectsData.length}
            </p>
            <p className="text-[11px] leading-tight text-muted-foreground sm:text-xs">
              {locale === "id"
                ? `Proyek (${minYear}–${maxYear})`
                : `Projects (${minYear}–${maxYear})`}
            </p>
          </div>
          <div className="px-3 py-2.5 sm:px-5 sm:py-4">
            <p className="text-lg font-bold tracking-tight text-foreground sm:text-2xl">
              {activeClientsCount}
            </p>
            <p className="text-[11px] leading-tight text-muted-foreground sm:text-xs">
              {locale === "id"
                ? "Klien & platform"
                : "Clients & orgs"}
            </p>
          </div>
          <div className="px-3 py-2.5 sm:px-5 sm:py-4">
            <p className="text-lg font-bold tracking-tight text-foreground sm:text-2xl">
              {featuredProjects.length}
            </p>
            <p className="text-[11px] leading-tight text-muted-foreground sm:text-xs">
              {locale === "id"
                ? "Karya unggulan"
                : "Featured works"}
            </p>
          </div>
        </div>
      </header>

      {/* Search & Discipline Filter */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((key) => {
            const count =
              key === "all"
                ? projectsData.length
                : key === "editing"
                  ? projectsData.filter(
                      (p) =>
                        p.discipline === "editing" ||
                        p.discipline === "videography"
                    ).length
                  : projectsData.filter((p) => p.discipline === key).length
            const active = activeFilter === key

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleFilterClick(key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span>{t(uiDictionary.disciplines[key])}</span>
                <span
                  className={cn(
                    "text-[10px]",
                    active ? "text-background/75" : "text-muted-foreground/75"
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="relative w-full sm:max-w-sm">
          <IconSearch
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            stroke={1.75}
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(uiDictionary.projects.searchPlaceholder)}
            className="h-9 pr-8 pl-8 text-xs"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <IconX className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Year-Grouped Timeline List */}
      {groupedByYear.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            {t(uiDictionary.projects.emptyTitle)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(uiDictionary.projects.emptyDesc)}
          </p>
        </div>
      ) : (
        <section aria-label="Projects Timeline" className="space-y-8">
          {groupedByYear.map(([year, items]) => (
            <div key={year} className="space-y-2.5">
              <div className="flex items-center justify-between px-1 text-xs font-medium text-muted-foreground">
                <span className="font-mono text-sm font-semibold text-foreground">
                  {year}
                </span>
                <span>{items.length}</span>
              </div>

              <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {items.map((project) => (
                  <ProjectTimelineCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  )
}
