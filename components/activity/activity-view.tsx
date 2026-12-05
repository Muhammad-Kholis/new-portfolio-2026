"use client"

import { useCallback, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  IconArrowRight,
  IconAward,
  IconBriefcase,
  IconCalendarEvent,
  IconExternalLink,
  IconFileText,
  IconPhoto,
  IconSchool,
  IconTrophy,
  IconUsersGroup,
  IconVideo,
  IconZoomIn,
} from "@tabler/icons-react"

import {
  activityList,
  getActivityHref,
  type ActivityCategory,
  type ActivityItem,
} from "@/data/activity"
import { uiDictionary } from "@/data/i18n"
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

type FilterOption = "all" | ActivityCategory

export function ActivityView() {
  const { locale, t } = useLanguage()
  const router = useRouter()
  const [filter, setFilter] = useState<FilterOption>("all")
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null
  )
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map())

  const getItemElement = useCallback(
    (id: string) => itemRefs.current.get(id) ?? null,
    []
  )

  const filterOptions: { value: FilterOption; label: string }[] = [
    { value: "all", label: t(uiDictionary.activity.filterAll) },
    { value: "work", label: t(uiDictionary.activity.filterWork) },
    {
      value: "organization",
      label: t(uiDictionary.activity.filterOrganization),
    },
    { value: "competition", label: t(uiDictionary.activity.filterCompetition) },
    { value: "education", label: t(uiDictionary.activity.filterEducation) },
  ]

  const filteredActivities = useMemo(() => {
    if (filter === "all") return activityList
    return activityList.filter((item) => item.category === filter)
  }, [filter])

  const allPhotos: GalleryItem[] = useMemo(() => {
    return filteredActivities.flatMap((item) => item.photos ?? [])
  }, [filteredActivities])

  const scrubberItems: TimelineScrubberItem[] = useMemo(
    () =>
      filteredActivities.map((item) => ({
        id: item.id,
        label: item.period,
        sublabel: item.organization,
      })),
    [filteredActivities]
  )

  const openPhoto = (src: string) => {
    const idx = allPhotos.findIndex((photo) => photo.src === src)
    if (idx !== -1) {
      setSelectedPhotoIndex(idx)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <IconCalendarEvent className="size-4" stroke={1.75} />
          <span>{t(uiDictionary.activity.timelineTitle)}</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t(uiDictionary.activity.title)}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t(uiDictionary.activity.subtitle)}
        </p>
      </header>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label={t(uiDictionary.activity.timelineTitle)}
        className="flex flex-wrap items-center gap-2"
      >
        {filterOptions.map((option) => {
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
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      {/* Timeline */}
      <section className="space-y-4">
        <ol className="relative space-y-4">
          {filteredActivities.map((item, index) => (
            <li
              key={item.id}
              ref={(el) => {
                if (el) itemRefs.current.set(item.id, el)
                else itemRefs.current.delete(item.id)
              }}
              className="relative pl-7"
            >
              {index < filteredActivities.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-7 bottom-[-16px] w-px bg-border"
                />
              )}

              <span
                aria-hidden="true"
                className="absolute left-0 top-5 flex size-5 items-center justify-center rounded-full border border-border bg-background"
              >
                <span
                  className={
                    index === 0
                      ? "size-2 rounded-full bg-foreground"
                      : "size-2 rounded-full bg-muted-foreground/50"
                  }
                />
              </span>

              <div
                onClick={() => router.push(getActivityHref(item))}
                className="group/card cursor-pointer rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <ActivityItemIcon item={item} />
                    <div className="space-y-0.5">
                      <h2 className="text-sm font-semibold text-foreground">
                        <Link
                          href={getActivityHref(item)}
                          onClick={(e) => e.stopPropagation()}
                          className="underline-offset-4 group-hover/card:underline"
                        >
                          {t(item.title)}
                        </Link>
                      </h2>
                      <p className="text-xs font-medium text-muted-foreground">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                    <Badge
                      variant="outline"
                      className="w-fit shrink-0 text-[10px] capitalize"
                    >
                      {getCategoryLabel(item.category, locale)}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="w-fit shrink-0 text-[11px]"
                    >
                      {item.period}
                    </Badge>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  {t(item.description)}
                </p>

                {/* Inline Documentation Photos */}
                {item.photos && item.photos.length > 0 && (
                  <div className="mt-4 space-y-2 border-t border-border/70 pt-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                      <IconPhoto className="size-3.5" stroke={1.75} />
                      <span>{t(uiDictionary.activity.documentationLabel)}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                      {item.photos.slice(0, 4).map((photo) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            openPhoto(photo.src)
                          }}
                          className="group overflow-hidden rounded-lg border border-border bg-muted/30 text-left transition-colors hover:border-foreground/30"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40">
                            <Image
                              src={photo.src}
                              alt={t(photo.caption)}
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="absolute right-2 bottom-2 inline-flex size-7 items-center justify-center rounded-md bg-background/85 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                              <IconZoomIn className="size-4" stroke={1.75} />
                            </span>
                          </div>
                          <p className="border-t border-border/70 px-3 py-2 text-[11px] text-muted-foreground">
                            {t(photo.caption)}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Card Footer: Media badges + Certificate + View Details */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                    {item.photos && item.photos.length > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <IconPhoto className="size-3.5" stroke={1.75} />
                        <span>
                          {item.photos.length}{" "}
                          {locale === "id" ? "foto" : "photos"}
                        </span>
                      </span>
                    )}
                    {item.videos && item.videos.length > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <IconVideo className="size-3.5" stroke={1.75} />
                        <span>{item.videos.length} video</span>
                      </span>
                    )}
                    {item.documents && item.documents.length > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <IconFileText className="size-3.5" stroke={1.75} />
                        <span>{item.documents.length} PDF</span>
                      </span>
                    )}
                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex w-fit items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
                      >
                        <IconAward className="size-3.5" stroke={1.75} />
                        <span>{t(uiDictionary.activity.viewCertificate)}</span>
                        <IconExternalLink className="size-3" stroke={1.75} />
                      </a>
                    )}
                  </div>

                  <Link
                    href={getActivityHref(item)}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    <span>{t(uiDictionary.activity.viewDetails)}</span>
                    <IconArrowRight className="size-3" stroke={1.75} />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <LightboxModal
        items={allPhotos}
        selectedIndex={selectedPhotoIndex}
        onSelectIndex={setSelectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
      />

      <TimelineScrubber
        items={scrubberItems}
        getElement={getItemElement}
        ariaLabel={t(uiDictionary.activity.timelineTitle)}
      />
    </div>
  )
}

function getCategoryLabel(category: ActivityCategory, locale: "en" | "id") {
  const labels: Record<ActivityCategory, { en: string; id: string }> = {
    work: { en: "Work", id: "Kerja" },
    organization: { en: "Organization", id: "Organisasi" },
    competition: { en: "Competition", id: "Kompetisi" },
    education: { en: "Education", id: "Pendidikan" },
  }
  return labels[category][locale]
}

function ActivityItemIcon({ item }: { item: ActivityItem }) {
  const [hasError, setHasError] = useState(false)
  const FallbackIcon =
    item.category === "education"
      ? IconSchool
      : item.category === "organization"
        ? IconUsersGroup
        : item.category === "competition"
          ? IconTrophy
          : IconBriefcase
  const showImage = Boolean(item.icon) && !hasError

  return (
    <div
      className={
        showImage
          ? "mt-0.5 flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-0.5"
          : "mt-0.5 flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/50 text-muted-foreground"
      }
    >
      {showImage ? (
        <img
          src={item.icon}
          alt={item.organization}
          className="size-full object-contain"
          onError={() => setHasError(true)}
        />
      ) : (
        <FallbackIcon className="size-4" stroke={1.75} />
      )}
    </div>
  )
}
