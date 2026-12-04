"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { IconArrowRight, IconCamera } from "@tabler/icons-react"

import {
  activityList,
  getAllActivityPhotos,
  type ActivityCategory,
} from "@/data/activity"
import { uiDictionary } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"
import { LightboxGallery } from "@/components/projects/lightbox-gallery"
import { cn } from "@/lib/utils"

type GalleryFilter = "all" | Exclude<ActivityCategory, "education">

export function GalleryView() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<GalleryFilter>("all")

  const allPhotos = useMemo(() => getAllActivityPhotos(), [])

  const photosByCategory = useMemo(() => {
    const getCategoryPhotos = (category: ActivityCategory) =>
      activityList
        .filter((item) => item.category === category)
        .flatMap((item) => item.photos ?? [])

    return {
      all: allPhotos,
      work: getCategoryPhotos("work"),
      organization: getCategoryPhotos("organization"),
      competition: getCategoryPhotos("competition"),
    }
  }, [allPhotos])

  const filterOptions: {
    value: GalleryFilter
    label: string
    count: number
  }[] = [
    {
      value: "all",
      label: t(uiDictionary.gallery.filterAll),
      count: photosByCategory.all.length,
    },
    {
      value: "work",
      label: t(uiDictionary.gallery.filterWork),
      count: photosByCategory.work.length,
    },
    {
      value: "organization",
      label: t(uiDictionary.gallery.filterOrganization),
      count: photosByCategory.organization.length,
    },
    {
      value: "competition",
      label: t(uiDictionary.gallery.filterCompetition),
      count: photosByCategory.competition.length,
    },
  ]

  const filteredPhotos = photosByCategory[filter]

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <IconCamera className="size-4" stroke={1.75} />
            <span>{t(uiDictionary.gallery.kicker)}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t(uiDictionary.gallery.title)}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t(uiDictionary.gallery.subtitle)}
          </p>
        </div>

        <Link
          href="/activity"
          className="inline-flex w-fit shrink-0 items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
        >
          <span>{t(uiDictionary.gallery.viewActivityTimeline)}</span>
          <IconArrowRight className="size-3.5" stroke={1.75} />
        </Link>
      </header>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label={t(uiDictionary.gallery.title)}
        className="flex flex-wrap items-center gap-2"
      >
        {filterOptions
          .filter((option) => option.value === "all" || option.count > 0)
          .map((option) => {
            const active = filter === option.value
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                )}
              >
                <span>{option.label}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    active ? "text-background/75" : "text-muted-foreground"
                  )}
                >
                  {option.count}
                </span>
              </button>
            )
          })}
      </div>

      {/* Photo Grid + Lightbox */}
      <section>
        <LightboxGallery key={filter} items={filteredPhotos} columns={3} />
      </section>
    </div>
  )
}
