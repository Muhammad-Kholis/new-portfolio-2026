"use client"

import { uiDictionary } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"
import { PortfolioCards } from "@/components/dashboard/portfolio-cards"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"
import { PortfolioTable } from "@/components/dashboard/portfolio-table"

export function DashboardClientView() {
  const { t } = useLanguage()

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t(uiDictionary.dashboard.title)}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t(uiDictionary.dashboard.subtitle)}
        </p>
      </header>

      <PortfolioCards />
      <PortfolioChart />
      <PortfolioTable />
    </div>
  )
}
