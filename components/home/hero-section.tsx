"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  IconArrowRight,
  IconCamera,
  IconCode,
  IconDownload,
  IconFileText,
  IconMovie,
  IconPalette,
  IconSparkles,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import type { Discipline } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const spotlights: {
  key: Discipline
  icon: React.ComponentType<{ className?: string; stroke?: number }>
  label: { en: string; id: string }
  summary: { en: string; id: string }
  stack: string[]
  accent: string
}[] = [
  {
    key: "it",
    icon: IconCode,
    label: { en: "Web & Mobile Engineering", id: "Pengembangan Web & Mobile" },
    summary: {
      en: "Cross-platform Flutter apps, Next.js web portals, Golang services, and Supabase backends.",
      id: "Aplikasi mobile Flutter, portal web Next.js, layanan Golang, dan backend Supabase.",
    },
    stack: ["Flutter", "Next.js", "Golang", "Supabase"],
    accent: "text-teal-600 dark:text-teal-400",
  },
  {
    key: "design",
    icon: IconPalette,
    label: { en: "UI/UX & Graphic Design", id: "UI/UX & Desain Grafis" },
    summary: {
      en: "Event branding, posters, banners, Instagram carousels, and clean product interfaces.",
      id: "Branding acara, poster, spanduk, carousel Instagram, dan antarmuka produk yang bersih.",
    },
    stack: ["Figma", "Photoshop", "Canva", "Blender"],
    accent: "text-sky-600 dark:text-sky-400",
  },
  {
    key: "editing",
    icon: IconMovie,
    label: { en: "Video Editing", id: "Video Editing" },
    summary: {
      en: "Rhythmic short-form reels, event highlights, and clean color grading.",
      id: "Penyuntingan reels ritmis, dokumentasi acara, dan color grading yang rapi.",
    },
    stack: ["Premiere Pro", "CapCut", "DaVinci Resolve"],
    accent: "text-amber-600 dark:text-amber-400",
  },
  {
    key: "photography",
    icon: IconCamera,
    label: { en: "Portrait & Graduation Photo", id: "Fotografi Potret & Wisuda" },
    summary: {
      en: "Editorial graduation portraits and curated carousel series shot on Canon EOS 250D.",
      id: "Potret wisuda editorial dan seri carousel terkurasi menggunakan Canon EOS 250D.",
    },
    stack: ["Canon EOS 250D", "50.0 mm", "Lightroom Web"],
    accent: "text-rose-600 dark:text-rose-400",
  },
]

export function HeroSection() {
  const { locale, t } = useLanguage()
  const [activeIndex, setActiveIndex] = React.useState(0)
  const active = spotlights[activeIndex]
  const ActiveIcon = active.icon
  const resumeHref = profileData.cvUrls[locale]
  const resumeFilename =
    locale === "id"
      ? "CV-Muhammad-Kholis-ID.pdf"
      : "CV-Muhammad-Kholis-EN.pdf"

  return (
    <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Narrative */}
      <div className="space-y-6 lg:col-span-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs text-muted-foreground shadow-2xs backdrop-blur-xs">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span>{t(profileData.availability)}</span>
          <span aria-hidden="true">•</span>
          <span>{t(profileData.location)}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {locale === "id"
              ? "Membangun Sistem Digital & Karya Visual Lintas Disiplin."
              : "Engineering Digital Systems & Crafting Visual Stories."}
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {t(profileData.bioBeforeStudio)}
            <Link
              href={profileData.studio.href}
              className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              {profileData.bioStudioName}
            </Link>
            {t(profileData.bioAfterStudio)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button render={<Link href="/projects" />}>
            <span>{t(uiDictionary.home.viewAllProjects)}</span>
            <IconArrowRight className="ml-1.5 size-4" stroke={1.75} />
          </Button>
          <Button
            variant="outline"
            render={
              <a href={resumeHref} target="_blank" rel="noreferrer" />
            }
          >
            <IconFileText className="mr-1.5 size-4" stroke={1.75} />
            <span>{t(uiDictionary.home.viewResume)}</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={t(uiDictionary.home.downloadResume)}
            title={t(uiDictionary.home.downloadResume)}
            render={
              <a href={`${resumeHref}&download=1`} download={resumeFilename} />
            }
          >
            <IconDownload className="size-4" stroke={1.75} />
          </Button>
          <Button variant="ghost" render={<Link href="/contact" />}>
            {t(uiDictionary.studio.ctaButton)}
          </Button>
        </div>
      </div>

      {/* Right Interactive Identity & Discipline Card */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-4 border-b border-border bg-muted/30 p-5">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-border bg-background shadow-xs">
              <Image
                src={profileData.avatars[0]}
                alt={profileData.name}
                fill
                sizes="64px"
                priority
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-foreground">
                {profileData.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {profileData.handle} • {profileData.studio.name}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                <IconSparkles className="size-3" stroke={1.75} />
                {locale === "id"
                  ? "Multi-Disiplin Kreatif & IT"
                  : "Creative Technologist"}
              </p>
            </div>
          </div>

          {/* Interactive Discipline Switcher */}
          <div className="grid grid-cols-4 border-b border-border bg-muted/15">
            {spotlights.map((item, idx) => {
              const Icon = item.icon
              const isSelected = idx === activeIndex
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "flex flex-col items-center gap-1 border-r border-border py-2.5 text-[11px] font-medium transition-colors last:border-r-0",
                    isSelected
                      ? "bg-background text-foreground"
                      : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                  )}
                >
                  <Icon
                    className={cn("size-4", isSelected && item.accent)}
                    stroke={1.75}
                  />
                  <span className="hidden sm:inline">
                    {item.key === "it"
                      ? "IT"
                      : item.key === "design"
                        ? "Design"
                        : item.key === "editing"
                          ? "Video"
                          : "Photo"}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ActiveIcon className={cn("size-4", active.accent)} stroke={1.75} />
                <h2 className="text-sm font-semibold text-foreground">
                  {t(active.label)}
                </h2>
              </div>
              <Link
                href={`/projects/${active.key}`}
                className="text-xs font-medium text-muted-foreground hover:text-foreground hover:underline"
              >
                {locale === "id" ? "Lihat karya →" : "See works →"}
              </Link>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {t(active.summary)}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-foreground/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
