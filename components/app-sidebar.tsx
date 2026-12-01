"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  IconArrowsMaximize,
  IconArrowsMinimize,
  IconBriefcase,
  IconBuildingStore,
  IconDeviceDesktop,
  IconFolder,
  IconHome,
  IconLayoutDashboard,
  IconMail,
  IconMoon,
  IconSun,
  IconUser,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"

interface AppSidebarProps {
  onNavigate?: () => void
  className?: string
}

export function AppSidebar({ onNavigate, className }: AppSidebarProps) {
  const pathname = usePathname()
  const { theme, setTheme, resolvedTheme } = useTheme()
  const { locale, toggleLocale, expanded, toggleExpanded, t } = useLanguage()
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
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

  const navItems = [
    { href: "/", label: t(uiDictionary.nav.home), icon: IconHome },
    { href: "/dashboard", label: t(uiDictionary.nav.dashboard), icon: IconLayoutDashboard },
    { href: "/projects", label: t(uiDictionary.nav.projects), icon: IconFolder },
    { href: "/about", label: t(uiDictionary.nav.about), icon: IconUser },
    { href: "/contact", label: t(uiDictionary.nav.contact), icon: IconMail },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const cycleTheme = () => {
    if (theme === "system") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    } else if (theme === "light") {
      setTheme("dark")
    } else {
      setTheme("system")
    }
  }

  const ThemeIcon = !mounted
    ? IconDeviceDesktop
    : theme === "system"
      ? IconDeviceDesktop
      : resolvedTheme === "dark"
        ? IconMoon
        : IconSun

  return (
    <aside
      className={cn(
        "flex h-full flex-col justify-between bg-background px-5 py-6",
        className
      )}
    >
      <div className="space-y-6">
        {/* Stacked Photo Card */}
        <div className="space-y-3">
          <div className="relative h-36 w-36 select-none">
            <div className="absolute top-1.5 left-4 h-32 w-32 rotate-3 overflow-hidden rounded-xl border bg-muted shadow-xs">
              <Image
                src={profileData.avatars[2] ?? profileData.avatars[0]}
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute top-1 left-2 h-32 w-32 -rotate-2 overflow-hidden rounded-xl border bg-muted shadow-xs">
              <Image
                src={profileData.avatars[1] ?? profileData.avatars[0]}
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-32 w-32 overflow-hidden rounded-xl border bg-card shadow-sm">
              <Image
                src={profileData.avatars[0]}
                alt={profileData.name}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-[15px] font-semibold tracking-tight text-foreground">
              {profileData.name}
            </p>
            <p className="text-xs text-muted-foreground">{profileData.handle}</p>
          </div>
        </div>

        <div className="border-t border-border" />

        {/* Platform Nav */}
        <nav aria-label="Primary Navigation" className="space-y-1.5">
          <p className="px-2.5 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground">
            {t(uiDictionary.nav.platform)}
          </p>
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                  active
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <Icon className="size-4 shrink-0" stroke={1.75} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Creative & Tech Venture */}
        <div className="space-y-1.5">
          <p className="px-2.5 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground">
            {t(uiDictionary.nav.venture)}
          </p>
          <Link
            href={profileData.studio.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
              isActive(profileData.studio.href)
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            )}
          >
            <IconBuildingStore className="size-4 shrink-0" stroke={1.75} />
            <span>{profileData.studio.name}</span>
          </Link>
          <Link
            href="/contact"
            onClick={onNavigate}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground/80 transition-colors hover:text-foreground"
          >
            <IconBriefcase className="size-3.5 shrink-0" stroke={1.75} />
            <span>{t(profileData.availability)}</span>
          </Link>
        </div>
      </div>

      {/* Footer Utility Bar */}
      <div className="mt-8 space-y-3 pt-4">
        <div className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-lg border border-border bg-background">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={t(uiDictionary.sidebar.toggleTheme)}
            title={t(uiDictionary.sidebar.toggleTheme)}
            className="flex h-8 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ThemeIcon className="size-3.5" stroke={1.75} />
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t(uiDictionary.sidebar.toggleLang)}
            title={t(uiDictionary.sidebar.toggleLang)}
            className="flex h-8 items-center justify-center text-[11px] font-semibold tracking-wider text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleExpanded}
            aria-label={t(uiDictionary.sidebar.toggleFocus)}
            title={t(uiDictionary.sidebar.toggleFocus)}
            className="flex h-8 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {expanded ? (
              <IconArrowsMinimize className="size-3.5" stroke={1.75} />
            ) : (
              <IconArrowsMaximize className="size-3.5" stroke={1.75} />
            )}
          </button>
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          {t(uiDictionary.sidebar.visitedPrefix)}{" "}
          <span className="font-medium text-foreground">
            {visits !== null ? visits.toLocaleString() : "—"}
          </span>{" "}
          {t(uiDictionary.sidebar.visitedSuffix)}
        </p>
      </div>
    </aside>
  )
}
