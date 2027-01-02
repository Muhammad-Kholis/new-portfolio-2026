import type { Locale, LocalizedText } from "./i18n"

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
  website: string
  cvUrls: Record<Locale, string>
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
  name: "Muhammad Kholis",
  firstName: "Kholis",
  handle: "@its.przvl._",
  location: {
    en: "Kota Langsa, Indonesia",
    id: "Kota Langsa, Indonesia",
  },
  availability: {
    en: "Available for projects",
    id: "Terbuka untuk proyek",
  },
  availableForWork: true,
  email: "parzivalxdd@gmail.com",
  phone: "+62 851-6178-7501",
  website: "https://kholis.parzello.my.id",
  cvUrls: {
    en: "/api/resume?lang=en",
    id: "/api/resume?lang=id",
  },
  avatars: [
    "/images/foto2.webp",
    "/images/foto1.webp",
    "/images/foto2.webp",
  ],
  bioBeforeStudio: {
    en: "D4 Informatics Engineering graduate from Politeknik Negeri Lhokseumawe (GPA 3.54/4.00) with fullstack experience in Golang backend services, Next.js/React web interfaces, and cross-platform mobile apps. Experienced in end-to-end development lifecycles—from API design, authentication/access control, and SQL/NoSQL data synchronization to deploying products used by real users, alongside ",
    id: "Lulusan D4 Teknik Informatika Politeknik Negeri Lhokseumawe (IPK 3,54/4,00) dengan pengalaman fullstack pada layanan backend Golang, antarmuka web Next.js/React, dan aplikasi mobile lintas platform. Terbiasa mengerjakan siklus pengembangan end-to-end—mulai dari perancangan API, autentikasi/kontrol akses, dan sinkronisasi data SQL/NoSQL hingga deployment produk yang dipakai pengguna, serta ",
  },
  bioStudioName: "Freelance & Studio",
  bioAfterStudio: {
    en: ", internships, and collaborative tech & creative initiatives.",
    id: ", proyek lepas, pengalaman magang, serta kolaborasi kreatif dan teknologi.",
  },
  studio: {
    name: "Kholis Studio",
    tagline: {
      en: "Web, Mobile & UI/UX Engineering",
      id: "Pengembangan Web, Mobile & UI/UX",
    },
    href: "/projects",
  },
  metrics: [
    {
      id: "projects",
      value: "19+",
      label: {
        en: "Web, mobile, design & photo projects",
        id: "Proyek web, mobile, desain & foto",
      },
    },
    {
      id: "experience",
      value: "4+ yrs",
      label: {
        en: "Hands-on development since 2022",
        id: "Pengalaman pengembangan sejak 2022",
      },
    },
    {
      id: "awards",
      value: "2x",
      label: {
        en: "National finalist (KMIPN VI & UI/UX)",
        id: "Finalis nasional (KMIPN VI & UI/UX)",
      },
    },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/TissuGalon",
      href: "https://github.com/TissuGalon",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/muhammad-kholis-51ba57195",
      href: "https://www.linkedin.com/in/muhammad-kholis-51ba57195",
      icon: "linkedin",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@its.przvl._",
      href: "https://www.instagram.com/its.przvl._",
      icon: "instagram",
    },
    {
      id: "mail",
      label: "Email",
      handle: "parzivalxdd@gmail.com",
      href: "mailto:parzivalxdd@gmail.com",
      icon: "mail",
    },
  ],
}
