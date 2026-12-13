"use client"

import * as React from "react"
import {
  IconBrandBehance,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconMail,
  IconSend,
} from "@tabler/icons-react"
import { toast } from "sonner"
import { z } from "zod"

import { uiDictionary } from "@/data/i18n"
import { profileData, type SocialLink } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const inquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  discipline: z.string().min(1),
  budget: z.string().optional(),
  message: z.string().min(10),
})

const socialIconMap: Record<SocialLink["icon"], React.ComponentType<{ className?: string; stroke?: number }>> = {
  github: IconBrandGithub,
  linkedin: IconBrandLinkedin,
  instagram: IconBrandInstagram,
  youtube: IconBrandYoutube,
  behance: IconBrandBehance,
  mail: IconMail,
}

export function ContactView() {
  const { locale, t } = useLanguage()
  const [submitting, setSubmitting] = React.useState(false)
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    discipline: "it",
    budget: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = inquirySchema.safeParse(form)

    if (!parsed.success) {
      toast.error(
        locale === "id"
          ? "Mohon lengkapi nama, email valid, dan detail proyek minimal 10 karakter."
          : "Please enter a valid name, email address, and a brief of at least 10 characters."
      )
      return
    }

    const disciplineMap = uiDictionary.disciplines as Record<
      string,
      { en: string; id: string }
    >
    const disciplineLabel = disciplineMap[parsed.data.discipline]
      ? t(disciplineMap[parsed.data.discipline])
      : parsed.data.discipline

    const budgetText = parsed.data.budget?.trim() || "-"

    const lines =
      locale === "id"
        ? [
            "Halo Muhammad Kholis, saya ingin berdiskusi mengenai proyek:",
            "",
            `*Nama:* ${parsed.data.name.trim()}`,
            `*Email:* ${parsed.data.email.trim()}`,
            `*Bidang:* ${disciplineLabel}`,
            `*Anggaran:* ${budgetText}`,
            "",
            "*Detail Proyek:*",
            parsed.data.message.trim(),
          ]
        : [
            "Hi Muhammad Kholis, I would like to discuss a project:",
            "",
            `*Name:* ${parsed.data.name.trim()}`,
            `*Email:* ${parsed.data.email.trim()}`,
            `*Discipline:* ${disciplineLabel}`,
            `*Budget:* ${budgetText}`,
            "",
            "*Project Brief:*",
            parsed.data.message.trim(),
          ]

    const waUrl = `https://wa.me/6285161787501?text=${encodeURIComponent(lines.join("\n"))}`

    setSubmitting(true)
    const opened = window.open(waUrl, "_blank", "noopener,noreferrer")
    if (!opened) {
      window.location.href = waUrl
    }

    setSubmitting(false)
    setForm({
      name: "",
      email: "",
      discipline: "it",
      budget: "",
      message: "",
    })
    toast.success(
      locale === "id"
        ? "Mengarahkan ke WhatsApp..."
        : "Redirecting to WhatsApp..."
    )
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t(uiDictionary.contact.title)}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t(uiDictionary.contact.subtitle)}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-border bg-card p-5 lg:col-span-3"
        >
          <h2 className="text-base font-semibold text-foreground">
            {t(uiDictionary.contact.formTitle)}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name" className="text-xs">
                {t(uiDictionary.contact.nameLabel)}
              </Label>
              <Input
                id="contact-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alexandro"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-email" className="text-xs">
                {t(uiDictionary.contact.emailLabel)}
              </Label>
              <Input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-discipline" className="text-xs">
                {t(uiDictionary.contact.disciplineLabel)}
              </Label>
              <select
                id="contact-discipline"
                value={form.discipline}
                onChange={(e) =>
                  setForm({ ...form, discipline: e.target.value })
                }
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="it">{t(uiDictionary.disciplines.it)}</option>
                <option value="design">
                  {t(uiDictionary.disciplines.design)}
                </option>
                <option value="editing">
                  {t(uiDictionary.disciplines.editing)}
                </option>
                <option value="photography">
                  {t(uiDictionary.disciplines.photography)}
                </option>
                <option value="videography">
                  {t(uiDictionary.disciplines.videography)}
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-budget" className="text-xs">
                {t(uiDictionary.contact.budgetLabel)}
              </Label>
              <Input
                id="contact-budget"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="e.g. $1,500 – $5,000"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-message" className="text-xs">
              {t(uiDictionary.contact.messageLabel)}
            </Label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={
                locale === "id"
                  ? "Ceritakan tujuan, lini masa, dan kebutuhan proyek Anda..."
                  : "Tell me about your goals, timeline, and scope..."
              }
              required
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>

          <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
            <IconSend className="mr-1.5 size-3.5" stroke={1.75} />
            {t(uiDictionary.contact.submitBtn)}
          </Button>
        </form>

        {/* Direct Channels */}
        <div className="space-y-3 lg:col-span-2">
          <h2 className="text-base font-semibold text-foreground">
            {t(uiDictionary.contact.directTitle)}
          </h2>
          <div className="space-y-2">
            {profileData.socials.map((social) => {
              const Icon = socialIconMap[social.icon]
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.icon === "mail" ? undefined : "_blank"}
                  rel={social.icon === "mail" ? undefined : "noreferrer"}
                  className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-foreground/30"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className="size-4 text-muted-foreground"
                      stroke={1.75}
                    />
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {social.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
