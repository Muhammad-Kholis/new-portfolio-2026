"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
  IconBuildingStore,
  IconFolder,
  IconHome,
  IconLanguage,
  IconLayoutDashboard,
  IconMail,
  IconMoon,
  IconSearch,
  IconSun,
  IconUser,
  IconX,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { projectsData } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { locale, toggleLocale, t } = useLanguage()
  const [query, setQuery] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onOpenChange(!open)
      } else if (e.key === "Escape" && open) {
        onOpenChange(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])

  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  if (!open) return null

  const pages = [
    { href: "/", label: t(uiDictionary.nav.home), icon: IconHome },
    { href: "/projects", label: t(uiDictionary.nav.projects), icon: IconFolder },
    { href: "/activity", label: t(uiDictionary.nav.activity), icon: IconBuildingStore },
    { href: "/studio", label: "Kholis Studio", icon: IconBuildingStore },
    { href: "/dashboard", label: t(uiDictionary.nav.dashboard), icon: IconLayoutDashboard },
    { href: "/about", label: t(uiDictionary.nav.about), icon: IconUser },
    { href: "/contact", label: t(uiDictionary.nav.contact), icon: IconMail },
  ]

  const q = query.trim().toLowerCase()
  const filteredPages = pages.filter((p) => p.label.toLowerCase().includes(q))
  const filteredProjects = projectsData
    .filter((p) => {
      if (!q) return true
      return (
        p.title.en.toLowerCase().includes(q) ||
        p.title.id.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    })
    .slice(0, 4)

  const navigate = (href: string) => {
    onOpenChange(false)
    setQuery("")
    router.push(href)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={() => onOpenChange(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-20 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <IconSearch className="size-4 text-muted-foreground" stroke={1.75} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "id"
                ? "Cari halaman, proyek, atau aksi..."
                : "Search pages, projects, or actions..."
            }
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <IconX className="size-4" />
          </button>
        </div>

        <div className="max-h-80 space-y-4 overflow-y-auto p-3">
          {filteredPages.length > 0 && (
            <div className="space-y-1">
              <p className="px-2 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                {locale === "id" ? "Navigasi" : "Pages"}
              </p>
              {filteredPages.map((page) => {
                const Icon = page.icon
                return (
                  <button
                    key={page.href}
                    type="button"
                    onClick={() => navigate(page.href)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted"
                  >
                    <Icon className="size-4 text-muted-foreground" stroke={1.75} />
                    <span>{page.label}</span>
                  </button>
                )
              })}
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div className="space-y-1">
              <p className="px-2 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                {t(uiDictionary.nav.projects)}
              </p>
              {filteredProjects.map((project) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => navigate(`/projects/${project.slug}`)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted"
                >
                  <span className="truncate">{t(project.title)}</span>
                  <span className="ml-2 shrink-0 text-[11px] text-muted-foreground">
                    {t(uiDictionary.disciplines[project.discipline])}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="space-y-1 border-t border-border pt-2">
            <p className="px-2 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              {locale === "id" ? "Preferensi" : "Quick Actions"}
            </p>
            <button
              type="button"
              onClick={() => {
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
                onOpenChange(false)
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted"
            >
              {resolvedTheme === "dark" ? (
                <IconSun className="size-4 text-muted-foreground" stroke={1.75} />
              ) : (
                <IconMoon className="size-4 text-muted-foreground" stroke={1.75} />
              )}
              <span>{t(uiDictionary.sidebar.toggleTheme)}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                toggleLocale()
                onOpenChange(false)
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted"
            >
              <IconLanguage className="size-4 text-muted-foreground" stroke={1.75} />
              <span>
                {t(uiDictionary.sidebar.toggleLang)} ({locale === "en" ? "ID" : "EN"})
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
