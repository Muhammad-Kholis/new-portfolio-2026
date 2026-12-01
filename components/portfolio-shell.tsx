"use client"

import * as React from "react"

import { TopNavbar } from "@/components/top-navbar"
import { SiteFooter } from "@/components/site-footer"
import { MobileBottomBar } from "@/components/mobile-bottom-bar"

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-studio-grid flex min-h-screen flex-col pb-20 md:pb-0">
      <TopNavbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {children}
      </main>
      <SiteFooter />
      <MobileBottomBar />
    </div>
  )
}
