"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  IconCalendarEvent,
  IconFolder,
  IconHome,
  IconMail,
  IconPhoto,
  IconUser,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"

/**
 * Floating bottom navigation bar shown on mobile viewports (`< md`)
 * for quick one-handed access to primary portfolio routes.
 */
export function MobileBottomBar() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const navItems = [
    { href: "/", label: t(uiDictionary.nav.home), icon: IconHome },
    { href: "/projects", label: t(uiDictionary.nav.projects), icon: IconFolder },
    {
      href: "/activity",
      label: t(uiDictionary.nav.activity),
      icon: IconCalendarEvent,
    },
    { href: "/about", label: t(uiDictionary.nav.about), icon: IconUser },
    { href: "/gallery", label: t(uiDictionary.nav.gallery), icon: IconPhoto },
    { href: "/contact", label: t(uiDictionary.nav.contact), icon: IconMail },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <nav
        aria-label="Mobile Navigation"
        className="pointer-events-auto mx-auto grid w-full max-w-md grid-cols-6 items-center gap-0.5 rounded-2xl border border-border/80 bg-background/85 p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl dark:shadow-black/40"
      >
        {navItems.map((item) => {
          const active = isActive(item.href)
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium leading-none transition-all active:scale-95",
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" stroke={active ? 2 : 1.75} />
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
