"use client"

import { IconBriefcase, IconClock, IconLayersIntersect } from "@tabler/icons-react"

import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"

const metricIcons = [IconLayersIntersect, IconClock, IconBriefcase]

export function HighlightMetrics() {
  const { t } = useLanguage()

  return (
    <section aria-label="Highlights" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {profileData.metrics.map((metric, idx) => {
        const Icon = metricIcons[idx % metricIcons.length]
        return (
          <div
            key={metric.id}
            className="flex items-start justify-between rounded-2xl border border-border bg-card/90 p-5 transition-colors hover:border-foreground/20"
          >
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t(metric.label)}
              </p>
            </div>
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
              <Icon className="size-4" stroke={1.75} />
            </div>
          </div>
        )
      })}
    </section>
  )
}
