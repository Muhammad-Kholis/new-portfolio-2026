"use client"

import { useMemo, useState, type ReactNode } from "react"
import Link from "next/link"
import {
  IconArrowRight,
  IconAward,
  IconBriefcase,
  IconCamera,
  IconDownload,
  IconExternalLink,
  IconFileText,
  IconSchool,
  IconUsersGroup,
} from "@tabler/icons-react"

import { getTopActivityPhotos } from "@/data/activity"
import {
  certificationsList,
  experienceList,
  type ExperienceItem,
} from "@/data/experience"
import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"
import { LightboxGallery } from "@/components/projects/lightbox-gallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function AboutView() {
  const { locale, t } = useLanguage()
  const workExperiences = experienceList.filter(
    (item) => item.type === "work" || item.type === "freelance"
  )
  const orgExperiences = experienceList.filter(
    (item) => item.type === "organization"
  )
  const educations = experienceList.filter((item) => item.type === "education")
  const resumeHref = profileData.cvUrls[locale]
  const resumeFilename =
    locale === "id"
      ? "CV-Muhammad-Kholis-ID.pdf"
      : "CV-Muhammad-Kholis-EN.pdf"
  const altLocale = locale === "id" ? "en" : "id"
  const altResumeHref = profileData.cvUrls[altLocale]
  const topActivityPhotos = useMemo(() => getTopActivityPhotos(6), [])

  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t(uiDictionary.about.title)}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t(uiDictionary.about.subtitle)}
          </p>
        </div>

        <div className="flex flex-col items-start gap-1.5 sm:items-end">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              render={<a href={resumeHref} target="_blank" rel="noreferrer" />}
            >
              <IconFileText className="mr-1.5 size-4" stroke={1.75} />
              {t(uiDictionary.home.viewResume)} ({locale.toUpperCase()})
            </Button>

            <Button
              size="sm"
              render={
                <a href={`${resumeHref}&download=1`} download={resumeFilename} />
              }
            >
              <IconDownload className="mr-1.5 size-4" stroke={1.75} />
              {t(uiDictionary.home.downloadResume)}
            </Button>
          </div>

          <a
            href={altResumeHref}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {locale === "id"
              ? "Lihat versi Bahasa Inggris (EN) →"
              : "View Indonesian version (ID) →"}
          </a>
        </div>
      </header>

      {/* Bio */}
      <section className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-foreground/85">
        <p>
          {t(profileData.bioBeforeStudio)}
          <span className="font-semibold text-foreground">
            {profileData.bioStudioName}
          </span>
          {t(profileData.bioAfterStudio)}
        </p>
      </section>

      {/* Education */}
      <TimelineSection
        title={t(uiDictionary.about.educationTitle)}
        icon={<IconSchool className="size-4 text-muted-foreground" stroke={1.75} />}
        items={educations}
      />

      {/* Work Experience */}
      <TimelineSection
        title={t(uiDictionary.about.workExperienceTitle)}
        icon={<IconBriefcase className="size-4 text-muted-foreground" stroke={1.75} />}
        items={workExperiences}
      />

      {/* Organizational Experience */}
      <TimelineSection
        title={t(uiDictionary.about.orgExperienceTitle)}
        icon={<IconUsersGroup className="size-4 text-muted-foreground" stroke={1.75} />}
        items={orgExperiences}
      />

      {/* Certifications */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <IconAward className="size-4 text-muted-foreground" stroke={1.75} />
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {t(uiDictionary.about.certificationsTitle)}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {certificationsList.map((cert) => (
            <div
              key={cert.id}
              className="group flex flex-col justify-between gap-3 overflow-hidden rounded-xl border border-border bg-card p-3.5"
            >
              <div className="space-y-3">
                {cert.thumbnail && (
                  <a
                    href={cert.certificateUrl ?? cert.thumbnail}
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted/40"
                  >
                    <img
                      src={cert.thumbnail}
                      alt={cert.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </a>
                )}

                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              </div>
              {cert.certificateUrl && (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-1 text-[11px] font-medium text-foreground underline-offset-4 hover:underline"
                >
                  <span>
                    {locale === "id" ? "Lihat Sertifikat" : "View Certificate"}
                  </span>
                  <IconExternalLink className="size-3" stroke={1.75} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Documentation Gallery */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <IconCamera className="size-4 text-muted-foreground" stroke={1.75} />
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              {t(uiDictionary.about.documentationTitle)}
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
          >
            <span>{t(uiDictionary.about.viewAllGallery)}</span>
            <IconArrowRight className="size-3.5" stroke={1.75} />
          </Link>
        </div>

        <LightboxGallery items={topActivityPhotos} columns={3} />
      </section>
    </div>
  )
}

interface TimelineSectionProps {
  title: string
  icon: ReactNode
  items: ExperienceItem[]
}

function TimelineSection({ title, icon, items }: TimelineSectionProps) {
  const { t } = useLanguage()

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      </div>

      <ol className="relative space-y-4">
        {items.map((item, index) => (
          <li key={item.id} className="relative pl-7">
            {index < items.length - 1 && (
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

            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <TimelineItemIcon item={item} />
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-foreground">
                      {t(item.title)}
                    </h3>
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <Badge variant="secondary" className="w-fit shrink-0 text-[11px]">
                  {item.period}
                </Badge>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                {t(item.description)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function TimelineItemIcon({ item }: { item: ExperienceItem }) {
  const [hasError, setHasError] = useState(false)
  const FallbackIcon =
    item.type === "education"
      ? IconSchool
      : item.type === "organization"
        ? IconUsersGroup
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
