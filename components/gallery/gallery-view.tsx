"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  IconArrowRight,
  IconCalendarEvent,
  IconCamera,
  IconZoomIn,
} from "@tabler/icons-react"

import type { GalleryCategory, GalleryPhotoRecord } from "@/data/gallery"
import { uiDictionary, type LocalizedText } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"
import {
  LightboxModal,
  type GalleryItem,
} from "@/components/projects/lightbox-gallery"
import {
  TimelineScrubber,
  type TimelineScrubberItem,
} from "@/components/timeline-scrubber"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type GalleryFilter = "all" | GalleryCategory

interface PhotoDateGroup {
  period: string
  sortTime: number
  albums: {
    key: string
    title: LocalizedText
    href?: string
  }[]
  photos: {
    item: GalleryItem
    globalIndex: number
  }[]
}

export function GalleryView({ photos }: { photos: GalleryPhotoRecord[] }) {
  const { locale, t } = useLanguage()
  const [filter, setFilter] = useState<GalleryFilter>("all")
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null
  )
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map())

  const getSectionElement = useCallback(
    (id: string) => sectionRefs.current.get(id) ?? null,
    []
  )

  const countsByCategory = useMemo(() => {
    const counts: Record<GalleryFilter, number> = {
      all: photos.length,
      gallery: 0,
      work: 0,
      organization: 0,
      competition: 0,
    }
    for (const photo of photos) {
      counts[photo.category] = (counts[photo.category] ?? 0) + 1
    }
    return counts
  }, [photos])

  const filterOptions: {
    value: GalleryFilter
    label: string
    count: number
  }[] = [
    {
      value: "all",
      label: t(uiDictionary.gallery.filterAll),
      count: countsByCategory.all,
    },
    {
      value: "gallery",
      label: t(uiDictionary.gallery.filterGallery),
      count: countsByCategory.gallery,
    },
    {
      value: "work",
      label: t(uiDictionary.gallery.filterWork),
      count: countsByCategory.work,
    },
    {
      value: "organization",
      label: t(uiDictionary.gallery.filterOrganization),
      count: countsByCategory.organization,
    },
    {
      value: "competition",
      label: t(uiDictionary.gallery.filterCompetition),
      count: countsByCategory.competition,
    },
  ]

  const { filteredPhotos, dateGroups } = useMemo(() => {
    const matching =
      filter === "all"
        ? photos
        : photos.filter((photo) => photo.category === filter)

    const groupMap = new Map<
      string,
      {
        period: string
        sortTime: number
        albumMap: Map<string, { key: string; title: LocalizedText; href?: string }>
        rawPhotos: GalleryItem[]
      }
    >()

    for (const photo of matching) {
      let group = groupMap.get(photo.period)
      if (!group) {
        group = {
          period: photo.period,
          sortTime: photo.sortTime,
          albumMap: new Map(),
          rawPhotos: [],
        }
        groupMap.set(photo.period, group)
      }

      if (photo.sortTime > group.sortTime) {
        group.sortTime = photo.sortTime
      }

      if (photo.albumTitle) {
        const albumKey = photo.albumHref ?? photo.albumTitle.id
        if (!group.albumMap.has(albumKey)) {
          group.albumMap.set(albumKey, {
            key: albumKey,
            title: photo.albumTitle,
            href: photo.albumHref,
          })
        }
      }

      group.rawPhotos.push({
        src: photo.src,
        caption: photo.caption,
      })
    }

    const sortedGroups = Array.from(groupMap.values()).sort(
      (a, b) => b.sortTime - a.sortTime
    )

    const flatPhotos: GalleryItem[] = []
    const finalGroups: PhotoDateGroup[] = sortedGroups.map((group) => {
      const indexedPhotos = group.rawPhotos.map((item) => {
        const globalIndex = flatPhotos.length
        flatPhotos.push(item)
        return { item, globalIndex }
      })

      return {
        period: group.period,
        sortTime: group.sortTime,
        albums: Array.from(group.albumMap.values()),
        photos: indexedPhotos,
      }
    })

    return {
      filteredPhotos: flatPhotos,
      dateGroups: finalGroups,
    }
  }, [photos, filter])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const targetPeriod = params.get("period")
    if (!targetPeriod) return
    const timer = window.setTimeout(() => {
      const el = sectionRefs.current.get(targetPeriod)
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 84
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [dateGroups.length])

  const scrubberItems: TimelineScrubberItem[] = useMemo(
    () =>
      dateGroups.map((group) => ({
        id: group.period,
        label: group.period,
        sublabel: `${group.photos.length} ${
          locale === "id"
            ? "foto"
            : group.photos.length === 1
              ? "photo"
              : "photos"
        }`,
      })),
    [dateGroups, locale]
  )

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
                onClick={() => {
                  setFilter(option.value)
                  setSelectedPhotoIndex(null)
                }}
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

      {/* Photo Grid Grouped by Date + Lightbox */}
      <div className="space-y-8">
        {dateGroups.map((group) => (
          <section
            key={group.period}
            ref={(el) => {
              if (el) sectionRefs.current.set(group.period, el)
              else sectionRefs.current.delete(group.period)
            }}
            className="space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <div className="flex items-center gap-1.5">
                  <IconCalendarEvent
                    className="size-4 text-muted-foreground"
                    stroke={1.75}
                  />
                  <h2 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
                    {group.period}
                  </h2>
                </div>

                {group.albums.length > 0 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="hidden text-muted-foreground/50 sm:inline"
                    >
                      •
                    </span>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                      {group.albums.map((album, idx) => (
                        <span
                          key={album.key}
                          className="inline-flex items-center"
                        >
                          {idx > 0 && <span className="mr-2">/</span>}
                          {album.href ? (
                            <Link
                              href={album.href}
                              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
                            >
                              {t(album.title)}
                            </Link>
                          ) : (
                            <span>{t(album.title)}</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <Badge
                variant="secondary"
                className="shrink-0 font-mono text-[11px]"
              >
                {group.photos.length}{" "}
                {locale === "id"
                  ? "foto"
                  : group.photos.length === 1
                    ? "photo"
                    : "photos"}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {group.photos.map(({ item, globalIndex }) => (
                <button
                  key={`${item.src}-${globalIndex}`}
                  type="button"
                  onClick={() => setSelectedPhotoIndex(globalIndex)}
                  className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-colors hover:border-foreground/30"
                >
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-muted/40 p-2">
                    <Image
                      src={item.src}
                      alt={t(item.caption)}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex size-7 items-center justify-center rounded-md bg-background/85 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <IconZoomIn className="size-4" stroke={1.75} />
                    </span>
                  </div>
                  <p className="border-t border-border px-2.5 py-2 text-[11px] text-muted-foreground sm:px-3.5 sm:py-2.5 sm:text-xs">
                    {t(item.caption)}
                  </p>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <LightboxModal
        items={filteredPhotos}
        selectedIndex={selectedPhotoIndex}
        onSelectIndex={setSelectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
      />

      <TimelineScrubber
        items={scrubberItems}
        getElement={getSectionElement}
        ariaLabel={t(uiDictionary.gallery.title)}
      />
    </div>
  )
}
