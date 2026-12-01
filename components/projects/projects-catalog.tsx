"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { IconSearch, IconX } from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { projectsData, type Discipline } from "@/data/projects"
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
  "videography",
]

export function ProjectsCatalog() {
  const { t } = useLanguage()
  const searchParams = useSearchParams()
  const initialParam = searchParams.get("discipline") as DisciplineFilter | null

  const [activeFilter, setActiveFilter] = React.useState<DisciplineFilter>(
    initialParam && filters.includes(initialParam) ? initialParam : "all"
  )
  const [query, setQuery] = React.useState("")

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return projectsData.filter((project) => {
      const matchesDiscipline =
        activeFilter === "all" || project.discipline === activeFilter
      if (!matchesDiscipline) return false
      if (!q) return true

      const haystack = [
        project.title.en,
        project.title.id,
        project.subtitle.en,
        project.subtitle.id,
        project.client,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [activeFilter, query])

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t(uiDictionary.projects.title)}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t(uiDictionary.projects.subtitle)}
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((key) => {
            const count =
              key === "all"
                ? projectsData.length
                : projectsData.filter((p) => p.discipline === key).length
            const active = activeFilter === key

            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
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

        <div className="relative w-full sm:w-64">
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

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            {t(uiDictionary.projects.emptyTitle)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(uiDictionary.projects.emptyDesc)}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
                <Image
                  src={project.coverImage}
                  alt={t(project.title)}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="text-[11px]">
                      {t(uiDictionary.disciplines[project.discipline])}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {project.year} • {project.client}
                    </span>
                  </div>

                  <h2 className="text-base font-semibold text-foreground group-hover:underline">
                    {t(project.title)}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {t(project.subtitle)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
