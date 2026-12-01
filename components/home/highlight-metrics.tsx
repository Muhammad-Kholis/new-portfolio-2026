"use client"

import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"

export function HighlightMetrics() {
  const { t } = useLanguage()

  return (
    <section aria-label="Highlights">
      <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {profileData.metrics.map((metric) => (
          <div key={metric.id} className="px-5 py-4 sm:px-6 sm:py-5">
            <p className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px]">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t(metric.label)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
