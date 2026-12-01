"use client"

import * as React from "react"
import {
  IconAperture,
  IconBrandBlender,
  IconBrandDocker,
  IconBrandFigma,
  IconBrandFramer,
  IconBrandGit,
  IconBrandLaravel,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBrandVercel,
  IconBulb,
  IconCamera,
  IconColorFilter,
  IconDatabase,
  IconDrone,
  IconMicrophone,
  IconMovie,
  IconPalette,
  IconPhoto,
  IconScissors,
  IconServer,
  IconSparkles,
  IconTerminal2,
  IconVideo,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { toolCategories, type ToolDisciplineGroup } from "@/data/tools"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ComponentType<{ className?: string; stroke?: number }>> = {
  nextjs: IconBrandNextjs,
  react: IconBrandReact,
  typescript: IconBrandTypescript,
  nodejs: IconBrandNodejs,
  laravel: IconBrandLaravel,
  postgresql: IconDatabase,
  tailwind: IconBrandTailwind,
  docker: IconBrandDocker,
  git: IconBrandGit,
  linux: IconTerminal2,
  redis: IconServer,
  vercel: IconBrandVercel,
  figma: IconBrandFigma,
  photoshop: IconPhoto,
  illustrator: IconPalette,
  blender: IconBrandBlender,
  canva: IconSparkles,
  framer: IconBrandFramer,
  premiere: IconMovie,
  aftereffects: IconSparkles,
  davinci: IconColorFilter,
  capcut: IconScissors,
  audition: IconMicrophone,
  frameio: IconVideo,
  lightroom: IconAperture,
  captureone: IconPhoto,
  camera: IconCamera,
  drone: IconDrone,
  lighting: IconBulb,
  audio: IconMicrophone,
}

type FilterOption = "all" | ToolDisciplineGroup

const filterTabs: { key: FilterOption; label: { en: string; id: string } }[] = [
  { key: "all", label: { en: "All", id: "Semua" } },
  { key: "it", label: { en: "IT & Dev", id: "IT & Dev" } },
  { key: "design", label: { en: "Design", id: "Desain" } },
  { key: "editing", label: { en: "Editing & Motion", id: "Editing & Motion" } },
  { key: "photo-video", label: { en: "Photo & Video", id: "Foto & Video" } },
]

export function ToolsMatrix() {
  const { t } = useLanguage()
  const [activeGroup, setActiveGroup] = React.useState<FilterOption>("all")

  const visibleCategories =
    activeGroup === "all"
      ? toolCategories
      : toolCategories.filter((cat) => cat.group === activeGroup)

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {t(uiDictionary.home.toolsTitle)}
        </h2>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1">
          {filterTabs.map((tab) => {
            const active = activeGroup === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveGroup(tab.key)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {t(tab.label)}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleCategories.map((category) => (
          <div
            key={category.id}
            className="space-y-4 rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {t(category.title)}
              </h3>
              <Badge variant="secondary" className="text-[11px]">
                {category.items.length}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((tool) => {
                const Icon = iconMap[tool.iconKey] ?? IconSparkles
                return (
                  <span
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/80 px-3 py-2 text-xs font-medium text-foreground/90 transition-colors hover:border-foreground/25 hover:bg-muted/50"
                  >
                    <Icon
                      className="size-3.5 shrink-0 text-muted-foreground"
                      stroke={1.75}
                    />
                    <span>{tool.name}</span>
                  </span>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
