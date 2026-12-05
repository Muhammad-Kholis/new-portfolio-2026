"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  IconMenu2,
  IconMoon,
  IconSearch,
  IconSun,
} from "@tabler/icons-react"

import { uiDictionary } from "@/data/i18n"
import { profileData } from "@/data/profile"
import { useLanguage } from "@/components/language-provider"
import { CommandPalette } from "@/components/command-palette"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export function TopNavbar() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const { locale, toggleLocale, t } = useLanguage()
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [cmdOpen, setCmdOpen] = React.useState(false)

  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  const navItems = [
    { href: "/", label: t(uiDictionary.nav.home) },
    { href: "/projects", label: t(uiDictionary.nav.projects) },
    { href: "/activity", label: t(uiDictionary.nav.activity) },
    { href: "/about", label: t(uiDictionary.nav.about) },
    { href: "/gallery", label: t(uiDictionary.nav.gallery) },
    { href: "/contact", label: t(uiDictionary.nav.contact) },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative size-8 overflow-hidden rounded-full border border-border bg-muted">
              <Image
                src={profileData.avatars[0]}
                alt={profileData.name}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                {profileData.name}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                {profileData.handle}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-1 rounded-full border border-border/80 bg-muted/40 p-1 md:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                    active
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command palette"
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-border bg-card px-2 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground sm:px-2.5"
            >
              <IconSearch className="size-3.5" stroke={1.75} />
              <span className="hidden lg:inline">
                {locale === "id" ? "Cari..." : "Search..."}
              </span>
              <kbd className="hidden rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t(uiDictionary.sidebar.toggleLang)}
              className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-card px-2.5 text-[11px] font-semibold tracking-wider text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              {locale.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label={t(uiDictionary.sidebar.toggleTheme)}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              {!mounted || resolvedTheme === "dark" ? (
                <IconSun className="size-4" stroke={1.75} />
              ) : (
                <IconMoon className="size-4" stroke={1.75} />
              )}
            </button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-sm"
                    className="md:hidden"
                    aria-label={t(uiDictionary.sidebar.menu)}
                  />
                }
              >
                <IconMenu2 className="size-4" stroke={1.75} />
              </SheetTrigger>
              <SheetContent side="right" className="w-[260px] p-5">
                <SheetTitle className="text-sm font-semibold">
                  {profileData.name}
                </SheetTitle>
                <nav className="mt-6 flex flex-col gap-1">
                  {navItems.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-lg px-3 py-2 text-sm transition-colors",
                          active
                            ? "bg-muted font-medium text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    )
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </>
  )
}
