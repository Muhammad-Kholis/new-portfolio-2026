"use client"

import {
  IconAward,
  IconBriefcase,
  IconCamera,
  IconCpu,
  IconDownload,
  IconExternalLink,
  IconFileText,
  IconSchool,
} from "@tabler/icons-react"

import {
  certificationsList,
  documentationPhotos,
  experienceList,
  gearCategories,
} from "@/data/experience"
import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"
import { LightboxGallery } from "@/components/projects/lightbox-gallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function AboutView() {
  const { locale, t } = useLanguage()
  const resumeHref = profileData.cvUrls[locale]
  const resumeFilename =
    locale === "id"
      ? "CV-Muhammad-Kholis-ID.pdf"
      : "CV-Muhammad-Kholis-EN.pdf"
  const altLocale = locale === "id" ? "en" : "id"
  const altResumeHref = profileData.cvUrls[altLocale]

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
              render={<a href={resumeHref} download={resumeFilename} />}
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

      {/* Experience & Education */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {t(uiDictionary.about.experienceTitle)}
        </h2>

        <div className="space-y-3">
          {experienceList.map((item) => {
            const Icon = item.type === "education" ? IconSchool : IconBriefcase
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex gap-3.5">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground">
                    <Icon className="size-4" stroke={1.75} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground">
                      {t(item.title)}
                    </h3>
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.organization}
                    </p>
                    <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
                      {t(item.description)}
                    </p>
                  </div>
                </div>

                <Badge variant="secondary" className="w-fit shrink-0 text-[11px]">
                  {item.period}
                </Badge>
              </div>
            )
          })}
        </div>
      </section>

      {/* Gear & Workstation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <IconCpu className="size-4 text-muted-foreground" stroke={1.75} />
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {t(uiDictionary.about.gearTitle)}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {gearCategories.map((cat) => (
            <div
              key={cat.id}
              className="space-y-3 rounded-xl border border-border bg-card p-5"
            >
              <h3 className="text-sm font-semibold text-foreground">
                {t(cat.title)}
              </h3>
              <ul className="space-y-2.5">
                {cat.items.map((gear) => (
                  <li key={gear.name} className="border-t border-border pt-2.5 first:border-t-0 first:pt-0">
                    <p className="text-xs font-medium text-foreground">
                      {gear.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {t(gear.note)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <IconAward className="size-4 text-muted-foreground" stroke={1.75} />
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {t(uiDictionary.about.certificationsTitle)}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {certificationsList.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-4"
            >
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {cert.title}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {cert.issuer} • {cert.year}
                </p>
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
        <div className="flex items-center gap-2">
          <IconCamera className="size-4 text-muted-foreground" stroke={1.75} />
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {locale === "id"
              ? "Dokumentasi & Kegiatan"
              : "Documentation & Highlights"}
          </h2>
        </div>

        <LightboxGallery items={documentationPhotos} />
      </section>
    </div>
  )
}
