"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { IconMenu2 } from "@tabler/icons-react"

import { profileData } from "@/data/profile"
import { uiDictionary } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"
import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function MobileHeader() {
  const [open, setOpen] = React.useState(false)
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-sm md:hidden">
      <Link href="/" className="flex items-center gap-2.5">
        <div className="relative size-8 overflow-hidden rounded-lg border border-border bg-muted">
          <Image
            src={profileData.avatars[0]}
            alt={profileData.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-foreground">
            {profileData.name}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {profileData.handle}
          </p>
        </div>
      </Link>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="outline" size="icon-sm" aria-label={t(uiDictionary.sidebar.menu)} />
          }
        >
          <IconMenu2 className="size-4" stroke={1.75} />
        </SheetTrigger>
        <SheetContent side="left" className="w-[270px] p-0">
          <SheetTitle className="sr-only">
            {t(uiDictionary.sidebar.menu)}
          </SheetTitle>
          <AppSidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  )
}
