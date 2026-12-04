"use client"

import { useState } from "react"
import Link from "next/link"
import {
  IconArrowLeft,
  IconArrowRight,
  IconBriefcase,
  IconDownload,
  IconExternalLink,
  IconFileText,
  IconPhoto,
  IconSchool,
  IconTrophy,
  IconUsersGroup,
  IconVideo,
} from "@tabler/icons-react"

import {
  getActivityHref,
  type ActivityCategory,
  type ActivityItem,
} from "@/data/activity"
import { uiDictionary } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"
import { LightboxGallery } from "@/components/projects/lightbox-gallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ActivityDetailViewProps {
  activity: ActivityItem
  prevActivity: ActivityItem | null
  nextActivity: ActivityItem | null
}

export function ActivityDetailView({
  activity,
  prevActivity,
  nextActivity,
}: ActivityDetailViewProps) {
  const { locale, t } = useLanguage()

  const hasVideos = Boolean(activity.videos && activity.videos.length > 0)
  const hasPhotos = Boolean(activity.photos && activity.photos.length > 0)
  const documentsList =
    activity.documents && activity.documents.length > 0
      ? activity.documents
      : activity.certificateUrl
        ? [
            {
              title: {
                en: "Activity Certificate (PDF)",
                id: "Sertifikat Aktivitas (PDF)",
              },
              url: activity.certificateUrl,
              type: "pdf" as const,
            },
          ]
        : []
  const hasDocuments = documentsList.length > 0
  const hasAnyMedia = hasVideos || hasPhotos || hasDocuments

  return (
    <article className="space-y-8">
      <div>
        <Link
          href="/activity"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft className="size-3.5" stroke={1.75} />
          <span>{t(uiDictionary.activity.backToActivity)}</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex items-start gap-4">
          <ActivityDetailIcon item={activity} />

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="text-[11px]">
                {getCategoryLabel(activity.category, locale)}
              </Badge>
              <Badge variant="secondary" className="text-[11px]">
                {activity.period}
              </Badge>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t(activity.title)}
            </h1>

            <p className="text-sm font-medium text-muted-foreground">
              {activity.organization}
            </p>
          </div>
        </div>
      </header>

      {/* Overview */}
      <section className="rounded-xl border border-border bg-card p-5 space-y-2">
        <h2 className="text-sm font-semibold text-foreground">
          {t(uiDictionary.activity.overview)}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t(activity.description)}
        </p>

        {activity.highlights && activity.highlights.length > 0 && (
          <div className="pt-3">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t(uiDictionary.activity.highlights)}
            </h3>
            <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground">
              {activity.highlights.map((item, idx) => (
                <li key={idx}>{t(item)}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Video Documentation */}
      {hasVideos && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <IconVideo className="size-4 text-muted-foreground" stroke={1.75} />
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              {t(uiDictionary.activity.videoDocumentation)}
            </h2>
          </div>

          <div className="space-y-4">
            {activity.videos!.map((video, idx) => (
              <div
                key={`${video.src}-${idx}`}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-video w-full bg-black">
                  {video.type === "file" ? (
                    <video
                      src={video.src}
                      controls
                      preload="metadata"
                      className="h-full w-full"
                    />
                  ) : (
                    <iframe
                      src={video.src}
                      title={t(video.title)}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>
                <p className="border-t border-border px-4 py-2.5 text-xs font-medium text-muted-foreground">
                  {t(video.title)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Photo Documentation */}
      {hasPhotos && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <IconPhoto className="size-4 text-muted-foreground" stroke={1.75} />
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              {t(uiDictionary.activity.photoDocumentation)}
            </h2>
          </div>

          <LightboxGallery items={activity.photos!} columns={4} />
        </section>
      )}

      {/* Documents & PDF Files */}
      {hasDocuments && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <IconFileText
              className="size-4 text-muted-foreground"
              stroke={1.75}
            />
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              {t(uiDictionary.activity.documentsFiles)}
            </h2>
          </div>

          <div className="space-y-3">
            {documentsList.map((doc, idx) => (
              <div
                key={`${doc.url}-${idx}`}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground">
                    <IconFileText className="size-5" stroke={1.75} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">
                      {t(doc.title)}
                    </p>
                    {doc.note && (
                      <p className="text-xs text-muted-foreground">
                        {t(doc.note)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    render={<a href={doc.url} target="_blank" rel="noreferrer" />}
                  >
                    <IconExternalLink className="mr-1.5 size-3.5" stroke={1.75} />
                    {t(uiDictionary.activity.openFile)}
                  </Button>
                  <Button
                    size="sm"
                    render={<a href={doc.url} download />}
                  >
                    <IconDownload className="mr-1.5 size-3.5" stroke={1.75} />
                    {t(uiDictionary.activity.downloadFile)}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {!hasAnyMedia && (
        <section className="rounded-xl border border-dashed border-border bg-muted/20 p-6 text-center text-xs text-muted-foreground">
          {t(uiDictionary.activity.noMedia)}
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Activity Pagination"
        className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevActivity ? (
          <Link
            href={getActivityHref(prevActivity)}
            className="group flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-foreground/30"
          >
            <IconArrowLeft
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5"
              stroke={1.75}
            />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">
                {t(uiDictionary.activity.previousActivity)}
              </p>
              <p className="truncate text-xs font-semibold text-foreground">
                {t(prevActivity.title)}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextActivity ? (
          <Link
            href={getActivityHref(nextActivity)}
            className="group flex items-center justify-end gap-2 rounded-xl border border-border bg-card px-4 py-3 text-right transition-colors hover:border-foreground/30"
          >
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">
                {t(uiDictionary.activity.nextActivity)}
              </p>
              <p className="truncate text-xs font-semibold text-foreground">
                {t(nextActivity.title)}
              </p>
            </div>
            <IconArrowRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              stroke={1.75}
            />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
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

function ActivityDetailIcon({ item }: { item: ActivityItem }) {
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
          ? "mt-0.5 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-1"
          : "mt-0.5 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/50 text-muted-foreground"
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
        <FallbackIcon className="size-5" stroke={1.75} />
      )}
    </div>
  )
}
