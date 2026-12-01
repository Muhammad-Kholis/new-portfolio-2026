import type { LocalizedText } from "./i18n"

export interface HighlightMetric {
  id: string
  value: string
  label: LocalizedText
}

export interface SocialLink {
  id: string
  label: string
  handle: string
  href: string
  icon: "github" | "linkedin" | "instagram" | "youtube" | "behance" | "mail"
}

export interface ProfileData {
  name: string
  firstName: string
  handle: string
  location: LocalizedText
  availability: LocalizedText
  availableForWork: boolean
  email: string
  phone: string
  cvUrl: string
  avatars: string[]
  bioBeforeStudio: LocalizedText
  bioStudioName: string
  bioAfterStudio: LocalizedText
  studio: {
    name: string
    tagline: LocalizedText
    href: string
  }
  metrics: HighlightMetric[]
  socials: SocialLink[]
}

export const profileData: ProfileData = {
  name: "Alexandro Pratama",
  firstName: "Alexandro",
  handle: "@alexpratama",
  location: {
    en: "Based in Jakarta, Indonesia",
    id: "Berdomisili di Jakarta, Indonesia",
  },
  availability: {
    en: "Available for projects",
    id: "Terbuka untuk proyek",
  },
  availableForWork: true,
  email: "hello@alexpratama.dev",
  phone: "+62 812-0000-0000",
  cvUrl: "/api/cv",
  avatars: [
    "/images/avatar-main.svg",
    "/images/avatar-stack-1.svg",
    "/images/avatar-stack-2.svg",
  ],
  bioBeforeStudio: {
    en: "I'm a multi-disciplinary engineer and visual creator. I build production web systems with TypeScript, Next.js, and Laravel—while crafting brand identities, commercial video edits, and editorial photography & cinematography. I also lead ",
    id: "Saya adalah seorang engineer dan kreator visual lintas disiplin. Sehari-hari saya membangun sistem web produksi menggunakan TypeScript, Next.js, dan Laravel—sekaligus mengerjakan desain identitas merek, video editing komersial, serta fotografi & sinematografi. Saya juga mengelola ",
  },
  bioStudioName: "Karsa Studio",
  bioAfterStudio: {
    en: ", an independent creative & technology practice helping brands ship digital products and visual stories.",
    id: ", sebuah studio independen di bidang teknologi dan kreatif yang membantu brand menghadirkan produk digital serta cerita visual.",
  },
  studio: {
    name: "Karsa Studio",
    tagline: {
      en: "Digital Product & Visual Production",
      id: "Produk Digital & Produksi Visual",
    },
    href: "/studio",
  },
  metrics: [
    {
      id: "projects",
      value: "48+",
      label: {
        en: "Projects delivered across IT & creative",
        id: "Proyek selesai di bidang IT & kreatif",
      },
    },
    {
      id: "experience",
      value: "5+ yrs",
      label: {
        en: "Multi-disciplinary production experience",
        id: "Tahun pengalaman produksi lintas disiplin",
      },
    },
    {
      id: "clients",
      value: "24+",
      label: {
        en: "Brands, startups & teams collaborated",
        id: "Brand, startup & tim yang berkolaborasi",
      },
    },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/alexpratama",
      href: "https://github.com",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/alexpratama",
      href: "https://linkedin.com",
      icon: "linkedin",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@alexpratama.vis",
      href: "https://instagram.com",
      icon: "instagram",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "@alexpratamafilm",
      href: "https://youtube.com",
      icon: "youtube",
    },
    {
      id: "behance",
      label: "Behance",
      handle: "behance.net/alexpratama",
      href: "https://behance.net",
      icon: "behance",
    },
    {
      id: "mail",
      label: "Email",
      handle: "hello@alexpratama.dev",
      href: "mailto:hello@alexpratama.dev",
      icon: "mail",
    },
  ],
}
