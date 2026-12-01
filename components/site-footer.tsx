"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconMail,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"

export function SiteFooter() {
  const { t } = useLanguage()
  const [visits, setVisits] = React.useState<number | null>(null)

  React.useEffect(() => {
    let cancelled = false
    fetch("/api/visits", { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.visits === "number") {
          setVisits(data.visits)
        }
      })
      .catch(() => {
        if (!cancelled) setVisits(222)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <footer className="border-t border-border/70 bg-background/60 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-medium text-foreground">
            {profileData.name} • {profileData.studio.name}
          </p>
          <p>
            {t(uiDictionary.sidebar.visitedPrefix)}{" "}
            <span className="font-medium text-foreground">
              {visits !== null ? visits.toLocaleString() : "—"}
            </span>{" "}
            {t(uiDictionary.sidebar.visitedSuffix)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/projects" className="hover:text-foreground">
            {t(uiDictionary.nav.projects)}
          </Link>
          <Link href="/studio" className="hover:text-foreground">
            Studio
          </Link>
          <Link href="/about" className="hover:text-foreground">
            {t(uiDictionary.nav.about)}
          </Link>
          <Link href="/contact" className="hover:text-foreground">
            {t(uiDictionary.nav.contact)}
          </Link>

          <span className="hidden h-3 w-px bg-border sm:inline-block" />

          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md p-1 hover:bg-muted hover:text-foreground"
            >
              <IconBrandGithub className="size-4" stroke={1.75} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md p-1 hover:bg-muted hover:text-foreground"
            >
              <IconBrandLinkedin className="size-4" stroke={1.75} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-md p-1 hover:bg-muted hover:text-foreground"
            >
              <IconBrandInstagram className="size-4" stroke={1.75} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="rounded-md p-1 hover:bg-muted hover:text-foreground"
            >
              <IconBrandYoutube className="size-4" stroke={1.75} />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              className="rounded-md p-1 hover:bg-muted hover:text-foreground"
            >
              <IconMail className="size-4" stroke={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
