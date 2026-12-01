"use client"

import * as React from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { MobileHeader } from "@/components/mobile-header"
import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const { expanded } = useLanguage()

  return (
    <div className="bg-editorial-stripes min-h-screen w-full">
      <div
        className={cn(
          "mx-auto flex min-h-screen w-full flex-col border-x border-border bg-background transition-[max-width] duration-300 md:flex-row",
          expanded ? "max-w-[1440px]" : "max-w-6xl"
        )}
      >
        <MobileHeader />

        <div className="hidden md:block md:w-[250px] md:shrink-0 md:border-r md:border-border">
          <div className="sticky top-0 h-screen overflow-y-auto">
            <AppSidebar />
          </div>
        </div>

        <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
          {children}
        </main>
      </div>
    </div>
  )
}
