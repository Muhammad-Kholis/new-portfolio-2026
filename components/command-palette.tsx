"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
  IconBriefcase,
  IconCalendarEvent,
  IconChartBar,
  IconFolder,
  IconHome,
  IconLanguage,
  IconLayoutGrid,
  IconMail,
  IconMoon,
  IconPhoto,
  IconSearch,
  IconSparkles,
  IconSun,
  IconTool,
  IconUser,
  IconX,
} from "@tabler/icons-react"

import type { GallerySearchAlbum } from "@/app/api/gallery/route"
import { activityList, getActivityHref } from "@/data/activity"
import { uiDictionary } from "@/data/i18n"
import { getProjectHref, projectsData } from "@/data/projects"
import { toolCategories } from "@/data/tools"
import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface SearchEntry {
  id: string
  group: "pages" | "projects" | "activity" | "gallery" | "tools" | "actions"
  label: string
  sublabel?: string
  badge?: string
  icon: React.ComponentType<{ className?: string; stroke?: number }>
  onSelect: () => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { locale, toggleLocale, t } = useLanguage()
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [galleryAlbums, setGalleryAlbums] = React.useState<
    GallerySearchAlbum[]
  >([])
  const [galleryLoaded, setGalleryLoaded] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)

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

  // Fetch gallery albums once when palette is opened
  React.useEffect(() => {
    if (!open || galleryLoaded) return
    let cancelled = false
    fetch("/api/gallery")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { albums?: GallerySearchAlbum[] } | null) => {
        if (!cancelled && data?.albums) {
          setGalleryAlbums(data.albums)
        }
      })
      .catch(() => {
        // Ignore network errors; other search sections still work
      })
      .finally(() => {
        if (!cancelled) setGalleryLoaded(true)
      })
    return () => {
      cancelled = true
    }
  }, [open, galleryLoaded])

  const navigate = React.useCallback(
    (href: string) => {
      onOpenChange(false)
      setQuery("")
      router.push(href)
    },
    [onOpenChange, router]
  )

  const q = query.trim().toLowerCase()

  const entries = React.useMemo<SearchEntry[]>(() => {
    const result: SearchEntry[] = []

    const pages = [
      {
        href: "/",
        label: t(uiDictionary.nav.home),
        keywords: "home beranda utama hero profile",
        icon: IconHome,
      },
      {
        href: "/projects",
        label: t(uiDictionary.nav.projects),
        keywords: "projects karya portfolio desain website aplikasi",
        icon: IconFolder,
      },
      {
        href: "/activity",
        label: t(uiDictionary.nav.activity),
        keywords: "activity aktivitas timeline pengalaman kerja organisasi lomba",
        icon: IconCalendarEvent,
      },
      {
        href: "/gallery",
        label: t(uiDictionary.nav.gallery),
        keywords: "gallery galeri foto dokumentasi album",
        icon: IconPhoto,
      },
      {
        href: "/about",
        label: t(uiDictionary.nav.about),
        keywords: "about tentang profil cv resume experience tools keahlian",
        icon: IconUser,
      },
      {
        href: "/studio",
        label: "Studio",
        keywords: "studio kreatif layanan jasa kolaborasi",
        icon: IconSparkles,
      },
      {
        href: "/dashboard",
        label: "Dashboard",
        keywords: "dashboard statistik analytics ringkasan data",
        icon: IconChartBar,
      },
      {
        href: "/contact",
        label: t(uiDictionary.nav.contact),
        keywords: "contact kontak email whatsapp sosial media",
        icon: IconMail,
      },
    ]

    for (const page of pages) {
      if (
        !q ||
        page.label.toLowerCase().includes(q) ||
        page.keywords.includes(q)
      ) {
        result.push({
          id: `page:${page.href}`,
          group: "pages",
          label: page.label,
          sublabel: page.href,
          icon: page.icon,
          onSelect: () => navigate(page.href),
        })
      }
    }

    // Projects
    const projectLimit = q ? 6 : 3
    const matchedProjects = projectsData
      .filter((p) => {
        if (!q) return true
        return (
          p.title.en.toLowerCase().includes(q) ||
          p.title.id.toLowerCase().includes(q) ||
          p.overview.en.toLowerCase().includes(q) ||
          p.overview.id.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          String(p.year).includes(q) ||
          p.discipline.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
        )
      })
      .slice(0, projectLimit)

    for (const project of matchedProjects) {
      result.push({
        id: `project:${project.slug}`,
        group: "projects",
        label: t(project.title),
        sublabel: `${project.client} • ${project.year}`,
        badge: t(uiDictionary.disciplines[project.discipline]),
        icon: IconLayoutGrid,
        onSelect: () => navigate(getProjectHref(project)),
      })
    }

    // Activities
    const activityLimit = q ? 6 : 3
    const matchedActivities = activityList
      .filter((item) => {
        if (!q) return true
        return (
          item.title.en.toLowerCase().includes(q) ||
          item.title.id.toLowerCase().includes(q) ||
          item.organization.toLowerCase().includes(q) ||
          item.period.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.en.toLowerCase().includes(q) ||
          item.description.id.toLowerCase().includes(q)
        )
      })
      .slice(0, activityLimit)

    for (const item of matchedActivities) {
      result.push({
        id: `activity:${item.id}`,
        group: "activity",
        label: t(item.title),
        sublabel: item.organization,
        badge: item.period,
        icon: IconBriefcase,
        onSelect: () => navigate(getActivityHref(item)),
      })
    }

    // Gallery albums / periods
    const galleryLimit = q ? 6 : 3
    const matchedGallery = galleryAlbums
      .filter((album) => {
        if (!q) return true
        return (
          album.albumTitle.en.toLowerCase().includes(q) ||
          album.albumTitle.id.toLowerCase().includes(q) ||
          album.period.toLowerCase().includes(q) ||
          album.category.toLowerCase().includes(q) ||
          album.captions.some((cap) => cap.toLowerCase().includes(q))
        )
      })
      .slice(0, galleryLimit)

    for (const album of matchedGallery) {
      result.push({
        id: `gallery:${album.key}`,
        group: "gallery",
        label: t(album.albumTitle),
        sublabel: album.period,
        badge: `${album.count} ${locale === "id" ? "foto" : album.count === 1 ? "photo" : "photos"}`,
        icon: IconPhoto,
        onSelect: () =>
          navigate(`/gallery?period=${encodeURIComponent(album.period)}`),
      })
    }

    // Tools (shown when searching)
    if (q.length >= 2) {
      const matchedTools: { name: string; category: string }[] = []
      for (const cat of toolCategories) {
        for (const item of cat.items) {
          if (item.name.toLowerCase().includes(q)) {
            matchedTools.push({
              name: item.name,
              category: t(cat.title),
            })
          }
        }
      }
      for (const tool of matchedTools.slice(0, 4)) {
        result.push({
          id: `tool:${tool.name}`,
          group: "tools",
          label: tool.name,
          sublabel: tool.category,
          badge: locale === "id" ? "Keahlian" : "Skill",
          icon: IconTool,
          onSelect: () => navigate("/about"),
        })
      }
    }

    // Quick Actions
    const actions: SearchEntry[] = [
      {
        id: "action:theme",
        group: "actions",
        label: t(uiDictionary.sidebar.toggleTheme),
        sublabel:
          resolvedTheme === "dark"
            ? locale === "id"
              ? "Beralih ke mode terang"
              : "Switch to light mode"
            : locale === "id"
              ? "Beralih ke mode gelap"
              : "Switch to dark mode",
        icon: resolvedTheme === "dark" ? IconSun : IconMoon,
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark")
          onOpenChange(false)
        },
      },
      {
        id: "action:lang",
        group: "actions",
        label: `${t(uiDictionary.sidebar.toggleLang)} (${locale === "en" ? "ID" : "EN"})`,
        sublabel:
          locale === "en"
            ? "Ubah bahasa ke Indonesia"
            : "Switch language to English",
        icon: IconLanguage,
        onSelect: () => {
          toggleLocale()
          onOpenChange(false)
        },
      },
    ]

    for (const action of actions) {
      if (
        !q ||
        action.label.toLowerCase().includes(q) ||
        (action.sublabel?.toLowerCase().includes(q) ?? false) ||
        "theme tema dark light bahasa language".includes(q)
      ) {
        result.push(action)
      }
    }

    return result
  }, [
    q,
    t,
    locale,
    galleryAlbums,
    resolvedTheme,
    setTheme,
    toggleLocale,
    onOpenChange,
    navigate,
  ])

  const safeActiveIndex = activeIndex < entries.length ? activeIndex : 0

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (entries.length === 0) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % entries.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + entries.length) % entries.length)
    } else if (e.key === "Enter") {
      e.preventDefault()
      entries[safeActiveIndex]?.onSelect()
    }
  }

  if (!open) return null

  const groupLabels: Record<SearchEntry["group"], string> = {
    pages: locale === "id" ? "Navigasi & Fitur" : "Pages & Features",
    projects: t(uiDictionary.nav.projects),
    activity: t(uiDictionary.nav.activity),
    gallery: t(uiDictionary.nav.gallery),
    tools: locale === "id" ? "Tools & Keahlian" : "Tools & Skills",
    actions: locale === "id" ? "Aksi Cepat" : "Quick Actions",
  }

  const groupOrder: SearchEntry["group"][] = [
    "pages",
    "projects",
    "activity",
    "gallery",
    "tools",
    "actions",
  ]

  let runningIdx = -1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={() => onOpenChange(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-16 backdrop-blur-xs sm:pt-20"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <IconSearch className="size-4 shrink-0 text-muted-foreground" stroke={1.75} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={
              locale === "id"
                ? "Cari halaman, proyek, aktivitas, galeri, atau aksi..."
                : "Search pages, projects, activity, gallery, or actions..."
            }
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setActiveIndex(0)
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="rounded-md px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {locale === "id" ? "Hapus" : "Clear"}
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close search"
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <IconX className="size-4" />
          </button>
        </div>

        <div ref={listRef} className="max-h-[65vh] space-y-4 overflow-y-auto p-3">
          {entries.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">
              {locale === "id"
                ? `Tidak ada hasil untuk "${query}"`
                : `No results found for "${query}"`}
            </div>
          ) : (
            groupOrder.map((groupKey) => {
              const groupItems = entries.filter((e) => e.group === groupKey)
              if (groupItems.length === 0) return null

              return (
                <div
                  key={groupKey}
                  className={cn(
                    "space-y-1",
                    groupKey === "actions" && "border-t border-border pt-2"
                  )}
                >
                  <p className="px-2 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                    {groupLabels[groupKey]}
                  </p>
                  {groupItems.map((entry) => {
                    runningIdx += 1
                    const isSelected = runningIdx === safeActiveIndex
                    const Icon = entry.icon

                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onMouseEnter={() => {
                          const idx = entries.findIndex((x) => x.id === entry.id)
                          if (idx !== -1) setActiveIndex(idx)
                        }}
                        onClick={entry.onSelect}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                          isSelected ? "bg-muted text-foreground" : "hover:bg-muted/70"
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Icon
                            className="size-4 shrink-0 text-muted-foreground"
                            stroke={1.75}
                          />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                              {entry.label}
                            </p>
                            {entry.sublabel && (
                              <p className="truncate text-[11px] text-muted-foreground">
                                {entry.sublabel}
                              </p>
                            )}
                          </div>
                        </div>

                        {entry.badge && (
                          <span className="shrink-0 rounded-md bg-background/80 px-2 py-0.5 text-[11px] text-muted-foreground ring-1 ring-border">
                            {entry.badge}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>

        <div className="hidden items-center justify-between border-t border-border bg-muted/30 px-4 py-2 text-[11px] text-muted-foreground sm:flex">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded bg-background px-1.5 py-0.5 font-mono text-[10px] ring-1 ring-border">
                ↑↓
              </kbd>{" "}
              {locale === "id" ? "Navigasi" : "Navigate"}
            </span>
            <span>
              <kbd className="rounded bg-background px-1.5 py-0.5 font-mono text-[10px] ring-1 ring-border">
                ↵
              </kbd>{" "}
              {locale === "id" ? "Buka" : "Open"}
            </span>
          </div>
          <span>
            <kbd className="rounded bg-background px-1.5 py-0.5 font-mono text-[10px] ring-1 ring-border">
              Esc
            </kbd>{" "}
            {locale === "id" ? "Tutup" : "Close"}
          </span>
        </div>
      </div>
    </div>
  )
}
