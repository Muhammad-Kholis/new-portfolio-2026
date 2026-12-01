"use client"

import Link from "next/link"
import {
  IconArrowRight,
  IconCamera,
  IconCode,
  IconMovie,
  IconPalette,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: IconCode,
    title: { en: "Web & Systems Engineering", id: "Pengembangan Web & Sistem" },
    desc: {
      en: "Full-stack Next.js, TypeScript, Laravel, REST/GraphQL APIs, and containerized cloud deployments.",
      id: "Pengembangan full-stack Next.js, TypeScript, Laravel, API REST/GraphQL, dan deployment berbasis Docker.",
    },
  },
  {
    icon: IconPalette,
    title: { en: "UI/UX & Brand Identity", id: "Desain UI/UX & Identitas Merek" },
    desc: {
      en: "Design systems in Figma, landing pages, product interfaces, and cohesive visual brand guidelines.",
      id: "Sistem desain di Figma, landing page, antarmuka produk, dan panduan identitas visual merek.",
    },
  },
  {
    icon: IconMovie,
    title: { en: "Video Editing & Motion", id: "Video Editing & Motion Graphics" },
    desc: {
      en: "Commercial brand films, high-retention social reels, sound design, and ACES color grading.",
      id: "Film komersial, reels media sosial, tata suara, dan color grading ACES.",
    },
  },
  {
    icon: IconCamera,
    title: { en: "Photography & Cinematography", id: "Fotografi & Sinematografi" },
    desc: {
      en: "Editorial portraits, product shoots, documentary coverage, and multi-cam event production.",
      id: "Potret editorial, foto produk, liputan dokumenter, dan produksi video acara.",
    },
  },
]

const workflowSteps = [
  {
    step: "01",
    title: { en: "Discovery & Brief", id: "Diskusi & Brief" },
    desc: {
      en: "Align on goals, audience, technical constraints, and creative references.",
      id: "Menyelaraskan tujuan, target audiens, kebutuhan teknis, dan referensi visual.",
    },
  },
  {
    step: "02",
    title: { en: "Architecture & Direction", id: "Arsitektur & Konsep" },
    desc: {
      en: "Define system blueprints, wireframes, shot lists, or editorial treatments.",
      id: "Menyusun blueprint sistem, wireframe, shot list, atau konsep penyuntingan.",
    },
  },
  {
    step: "03",
    title: { en: "Build & Production", id: "Eksekusi & Produksi" },
    desc: {
      en: "Iterative sprints with transparent staging previews and rough-cut reviews.",
      id: "Pengerjaan bertahap dengan pratinjau staging dan ulasan draf secara berkala.",
    },
  },
  {
    step: "04",
    title: { en: "Launch & Handover", id: "Rilis & Serah Terima" },
    desc: {
      en: "Production deployment, master asset exports, documentation, and post-launch support.",
      id: "Deployment produksi, ekspor aset master, dokumentasi, dan dukungan pasca-rilis.",
    },
  },
]

export function StudioView() {
  const { t } = useLanguage()

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {profileData.studio.name}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t(uiDictionary.studio.title)}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t(uiDictionary.studio.subtitle)}
        </p>
        <div className="pt-1">
          <Button size="sm" render={<Link href="/contact" />}>
            {t(uiDictionary.studio.ctaButton)}
            <IconArrowRight className="ml-1.5 size-3.5" stroke={1.75} />
          </Button>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {t(uiDictionary.studio.servicesTitle)}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title.en}
                className="space-y-2.5 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex size-8 items-center justify-center rounded-lg border border-border bg-muted/50 text-foreground">
                  <Icon className="size-4" stroke={1.75} />
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {t(service.title)}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t(service.desc)}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {t(uiDictionary.studio.workflowTitle)}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="space-y-2 rounded-xl border border-border bg-card p-4"
            >
              <span className="font-mono text-xs font-semibold text-muted-foreground">
                {item.step}
              </span>
              <h3 className="text-sm font-semibold text-foreground">
                {t(item.title)}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t(item.desc)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
