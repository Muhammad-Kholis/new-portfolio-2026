"use client"

import { uiDictionary } from "@/data/i18n"
import { projectsData } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function PortfolioCards() {
  const { locale } = useLanguage()

  const itCount = projectsData.filter((p) => p.discipline === "it").length
  const designCount = projectsData.filter((p) => p.discipline === "design").length
  const mediaCount = projectsData.filter(
    (p) =>
      p.discipline === "editing" ||
      p.discipline === "photography" ||
      p.discipline === "videography"
  ).length

  const cards = [
    {
      label: locale === "id" ? "Total Karya Terkurasi" : "Curated Works",
      value: String(projectsData.length),
      hint: locale === "id" ? "Lintas 5 disiplin" : "Across 5 disciplines",
    },
    {
      label: uiDictionary.disciplines.it[locale],
      value: String(itCount),
      hint: locale === "id" ? "Sistem web & CLI" : "Web systems & CLI",
    },
    {
      label: uiDictionary.disciplines.design[locale],
      value: String(designCount),
      hint: locale === "id" ? "Sistem desain & merek" : "Design systems & brand",
    },
    {
      label: locale === "id" ? "Foto, Video & Editing" : "Photo, Video & Editing",
      value: String(mediaCount),
      hint: locale === "id" ? "Komersial & editorial" : "Commercial & editorial",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((item) => (
        <Card key={item.label} className="py-4">
          <CardHeader className="px-4 py-0">
            <CardDescription className="text-xs">{item.label}</CardDescription>
            <CardTitle className="text-2xl font-bold tabular-nums">
              {item.value}
            </CardTitle>
            <p className="text-[11px] text-muted-foreground">{item.hint}</p>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
