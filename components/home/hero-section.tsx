"use client"

import Link from "next/link"
import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import type { Discipline } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"

const disciplinePills: { key: Discipline; labelKey: keyof typeof uiDictionary.disciplines }[] = [
  { key: "it", labelKey: "it" },
  { key: "design", labelKey: "design" },
  { key: "editing", labelKey: "editing" },
  { key: "photography", labelKey: "photography" },
  { key: "videography", labelKey: "videography" },
]

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="space-y-4">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-[34px]">
          {t(uiDictionary.home.greeting)} {profileData.firstName}{" "}
          <span className="inline-block" aria-hidden="true">
            👋
          </span>
        </h1>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span>{t(profileData.location)}</span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5">
            {profileData.availableForWork && (
              <span className="size-1.5 rounded-full bg-emerald-500" />
            )}
            <span>{t(profileData.availability)}</span>
          </span>
        </p>
      </div>

      <p className="max-w-3xl text-[15px] leading-relaxed text-foreground/85">
        {t(profileData.bioBeforeStudio)}
        <Link
          href={profileData.studio.href}
          className="font-medium text-teal-600 underline-offset-4 hover:underline dark:text-teal-400"
        >
          {profileData.bioStudioName}
        </Link>
        {t(profileData.bioAfterStudio)}
      </p>

      <div className="flex flex-wrap gap-2 pt-1">
        {disciplinePills.map((pill) => (
          <Link
            key={pill.key}
            href={`/projects?discipline=${pill.key}`}
            className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground"
          >
            {t(uiDictionary.disciplines[pill.labelKey])}
          </Link>
        ))}
      </div>
    </section>
  )
}
