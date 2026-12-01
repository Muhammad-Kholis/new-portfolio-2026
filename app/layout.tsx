import type { Metadata } from "next"
import { Geist_Mono, Space_Grotesk } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import { PortfolioShell } from "@/components/portfolio-shell"
import { Toaster } from "@/components/ui/sonner"
import { profileData } from "@/data/profile"
import { cn } from "@/lib/utils"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: `${profileData.name} — Multi-Disciplinary Portfolio`,
    template: `%s — ${profileData.name}`,
  },
  description:
    "Multi-disciplinary portfolio spanning Software Engineering, UI/UX Design, Video Editing, Photography, and Videography.",
  openGraph: {
    title: `${profileData.name} — Multi-Disciplinary Portfolio`,
    description:
      "Software engineering, product design, commercial video editing, and visual storytelling.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        spaceGrotesk.variable
      )}
    >
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <PortfolioShell>{children}</PortfolioShell>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
