"use client"

import {
  IconAward,
  IconCamera,
  IconExternalLink,
  IconUsersGroup,
} from "@tabler/icons-react"

import {
  certificationsList,
  documentationPhotos,
  experienceList,
} from "@/data/experience"
import { useLanguage } from "@/components/language-provider"
import { LightboxGallery } from "@/components/projects/lightbox-gallery"
import { Badge } from "@/components/ui/badge"

export function ActivityView() {
  const { locale, t } = useLanguage()

  const orgActivities = experienceList.filter(
    (item) => item.id === "komit-pnl" || item.id === "ukm-policy"
  )

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {locale === "id"
            ? "Aktivitas & Dokumentasi"
            : "Activity & Documentation"}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {locale === "id"
            ? "Kegiatan organisasi, kompetisi nasional, pencapaian sertifikat, dan dokumentasi visual."
            : "Organization roles, national competitions, verified certificates, and visual documentation."}
        </p>
      </header>

      {/* Organization & Community */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <IconUsersGroup
            className="size-4 text-muted-foreground"
            stroke={1.75}
          />
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {locale === "id"
              ? "Aktivitas & Organisasi"
              : "Organizations & Community"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {orgActivities.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between space-y-3 rounded-xl border border-border bg-card p-5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-[11px]">
                    {item.period}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {item.organization}
                  </span>
                </div>
                <h3 className="pt-1 text-sm font-semibold text-foreground">
                  {t(item.title)}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t(item.description)}
                </p>
              </div>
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
              ? "Galeri Dokumentasi"
              : "Documentation Gallery"}
          </h2>
        </div>

        <LightboxGallery items={documentationPhotos} />
      </section>

      {/* Certificates */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <IconAward className="size-4 text-muted-foreground" stroke={1.75} />
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {locale === "id"
              ? "Prestasi & Sertifikat"
              : "Achievements & Certificates"}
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
    </div>
  )
}
