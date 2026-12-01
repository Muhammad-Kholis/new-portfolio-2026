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
  metadataBase: new URL(profileData.website),
  title: {
    default: `${profileData.name} (${profileData.handle}) — Full Stack, Mobile & UI/UX Portfolio`,
    template: `%s — ${profileData.name}`,
  },
  description:
    "Portfolio of Muhammad Kholis (@TissuGalon), Informatics Engineering graduate building web & mobile apps with Flutter, Next.js, React, Golang, Firebase, Supabase, UI/UX Design, and Visual Production.",
  keywords: [
    "Muhammad Kholis",
    "TissuGalon",
    "Kholis Studio",
    "Portfolio",
    "Full Stack Developer",
    "Mobile Developer",
    "Flutter Developer",
    "Next.js Developer",
    "Golang Developer",
    "UI/UX Designer",
    "Politeknik Negeri Lhokseumawe",
    "Kota Langsa",
    "Aceh",
  ],
  authors: [{ name: profileData.name, url: profileData.website }],
  creator: profileData.name,
  publisher: profileData.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "Pj9ysNZ4Tsc8bpOYjQZIvz_6Tic2_cB2v9Cjkp5BKpc",
  },
  openGraph: {
    title: `${profileData.name} — Multi-Disciplinary Portfolio`,
    description:
      "Software engineering, Flutter & Next.js development, UI/UX design, commercial video editing, and visual storytelling.",
    url: profileData.website,
    siteName: `${profileData.name} — ${profileData.studio.name}`,
    locale: "en_US",
    alternateLocale: ["id_ID"],
    type: "website",
    images: [
      {
        url: profileData.avatars[0],
        width: 1200,
        height: 630,
        alt: `${profileData.name} — Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} (${profileData.handle}) — Portfolio`,
    description:
      "Full Stack & Mobile Developer (Flutter, Next.js, Golang) and UI/UX Designer.",
    images: [profileData.avatars[0]],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${profileData.website}/#person`,
      name: profileData.name,
      alternateName: profileData.handle,
      url: profileData.website,
      image: `${profileData.website}${profileData.avatars[0]}`,
      email: profileData.email,
      jobTitle: "Full Stack & Mobile Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kota Langsa",
        addressRegion: "Aceh",
        addressCountry: "ID",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Politeknik Negeri Lhokseumawe",
      },
      knowsAbout: [
        "Flutter",
        "Dart",
        "Next.js",
        "React",
        "TypeScript",
        "Golang",
        "Firebase",
        "Supabase",
        "UI/UX Design",
        "Video Editing",
        "Photography",
      ],
      sameAs: profileData.socials
        .filter((s) => s.href.startsWith("http"))
        .map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${profileData.website}/#website`,
      url: profileData.website,
      name: `${profileData.name} — ${profileData.studio.name}`,
      description:
        "Multi-disciplinary portfolio spanning Software Engineering, UI/UX Design, Video Editing, Photography, and Videography.",
      publisher: {
        "@id": `${profileData.website}/#person`,
      },
      inLanguage: ["en", "id"],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
