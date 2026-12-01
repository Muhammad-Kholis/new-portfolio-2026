import type { LocalizedText } from "./i18n"

export interface ExperienceItem {
  id: string
  period: string
  title: LocalizedText
  organization: string
  type: "work" | "freelance" | "organization" | "education"
  /** Path ke gambar icon/logo instansi (contoh: "/images/experience/logo.png") */
  icon?: string
  description: LocalizedText
}

export interface GearCategory {
  id: string
  title: LocalizedText
  items: { name: string; note: LocalizedText }[]
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  year: string
  certificateUrl?: string
  thumbnail?: string
}

export interface DocumentationPhoto {
  src: string
  caption: LocalizedText
}

export const experienceList: ExperienceItem[] = [
  {
    id: "tapugha",
    period: "Apr 2026 — Sep 2026",
    title: {
      en: "Fullstack Developer",
      id: "Fullstack Developer",
    },
    organization: "Tapugha Tech (Remote)",
    type: "work",
    icon: "/Icon/TapugaTech.jpg",
    description: {
      en: "Developed web applications using Golang for backend services and Next.js for frontend, alongside cross-platform mobile apps with Flutter and Docker containerization.",
      id: "Mengembangkan aplikasi web menggunakan Golang untuk layanan backend dan Next.js untuk frontend, serta aplikasi mobile lintas platform dengan Flutter dan kontainerisasi Docker.",
    },
  },
  {
    id: "diskominfo-aceh",
    period: "Agu 2025 — Jan 2026",
    title: {
      en: "Mobile Developer Intern",
      id: "Mobile Developer Intern",
    },
    organization: "Dinas Komunikasi, Informatika dan Persandian Aceh (Banda Aceh)",
    type: "work",
    icon: "/Icon/DiskominsaBandaAceh.jpg",
    description: {
      en: "Developed and maintained provincial government digital service mobile applications using Flutter and Firebase, collaborating with the IT team for user-friendly public services.",
      id: "Mengembangkan dan memelihara aplikasi mobile untuk layanan digital pemerintah provinsi menggunakan Flutter dan Firebase bersama tim IT.",
    },
  },
  {
    id: "freelance",
    period: "2022 — Present",
    title: {
      en: "Freelance Full Stack & Mobile Developer",
      id: "Freelance Full Stack & Mobile Developer",
    },
    organization: "Self-employed (Remote)",
    type: "freelance",
    icon: "",
    description: {
      en: "Delivered end-to-end client web and mobile applications from UI/UX design to backend integration using Next.js, React, Flutter, Firebase, and Supabase.",
      id: "Menyelesaikan berbagai proyek klien aplikasi web dan mobile secara end-to-end mulai dari desain UI/UX hingga integrasi backend dengan Next.js, React, Flutter, Firebase, dan Supabase.",
    },
  },
  {
    id: "komit-pnl",
    period: "2024 — 2025",
    title: {
      en: "Digihub Division Member — Komit PNL",
      id: "Anggota Divisi Digihub — Komit PNL",
    },
    organization: "Politeknik Negeri Lhokseumawe",
    type: "organization",
    icon: "/Icon/PoliteknikNegeriLhokseumawe.png",
    description: {
      en: "Designed and produced creative visual assets and high-quality digital publication materials to support organization events and branding.",
      id: "Merancang dan menyediakan aset visual kreatif serta materi publikasi digital berkualitas tinggi untuk mendukung kegiatan dan branding organisasi.",
    },
  },
  {
    id: "ukm-policy",
    period: "2023 — 2024",
    title: {
      en: "Head of Programming Division — UKM POLICY (Linux Community)",
      id: "Ketua Bidang Pemrograman — UKM POLICY (Linux Community)",
    },
    organization: "Politeknik Negeri Lhokseumawe",
    type: "organization",
    icon: "/Icon/UKMPolicy.png",
    description: {
      en: "Led application development initiatives and maintained the organization's official website throughout the term.",
      id: "Mengembangkan kebutuhan aplikasi dan melakukan pemeliharaan situs web organisasi selama periode kepengurusan.",
    },
  },
  {
    id: "edu-pnl",
    period: "2022 — 2026",
    title: {
      en: "Informatics Engineering (GPA: 3.54 / 4.00)",
      id: "Teknik Informatika (IPK: 3.54 / 4.00)",
    },
    organization: "Politeknik Negeri Lhokseumawe",
    type: "education",
    icon: "/Icon/PoliteknikNegeriLhokseumawe.png",
    description: {
      en: "Focused on software engineering, web & mobile application development, and active in campus tech & creative communities.",
      id: "Berfokus pada rekayasa perangkat lunak, pengembangan aplikasi web & mobile, serta aktif di komunitas teknologi dan kreatif kampus.",
    },
  },
  {
    id: "edu-smk",
    period: "2019 — 2022",
    title: {
      en: "Software Engineering (Final Score: 84.81)",
      id: "Rekayasa Perangkat Lunak (Nilai Akhir: 84.81)",
    },
    organization: "SMK Negeri 2 Kota Langsa",
    type: "education",
    icon: "/Icon/SMK2Langsa.jpg",
    description: {
      en: "Vocational foundation in software engineering, programming fundamentals, and web development.",
      id: "Fondasi kejuruan di bidang rekayasa perangkat lunak, dasar pemrograman, dan pengembangan web.",
    },
  },
]

export const gearCategories: GearCategory[] = [
  {
    id: "dev-stack",
    title: {
      en: "Core Engineering Stack",
      id: "Stack Utama Engineering",
    },
    items: [
      {
        name: "Flutter, Dart & Android Studio",
        note: { en: "Cross-platform Android & iOS mobile builds", id: "Pengembangan aplikasi mobile lintas platform" },
      },
      {
        name: "Next.js, React, TypeScript & Tailwind CSS",
        note: { en: "Modern responsive web interfaces & SSR", id: "Antarmuka web modern responsif & SSR" },
      },
      {
        name: "Golang, Firebase, Supabase & PostgreSQL",
        note: { en: "Backend services, real-time sync & relational data", id: "Layanan backend, sinkronisasi real-time & database" },
      },
    ],
  },
  {
    id: "design-creative",
    title: {
      en: "Design & Creative Suite",
      id: "Perangkat Desain & Kreatif",
    },
    items: [
      {
        name: "Figma",
        note: { en: "UI/UX wireframing, prototyping & design systems", id: "Wireframing UI/UX, prototipe & sistem desain" },
      },
      {
        name: "Adobe Photoshop & Canva",
        note: { en: "Digital publications, posters & brand visuals", id: "Publikasi digital, poster & visual branding" },
      },
      {
        name: "Blender",
        note: { en: "3D visual exploration & creative assets", id: "Eksplorasi visual 3D & aset kreatif" },
      },
    ],
  },
]

export const certificationsList: CertificationItem[] = [
  {
    id: "uiux-usk",
    title: "Finalis – UI/UX, Computer Multi-Challenge Day 2025",
    issuer: "Universitas Syiah Kuala",
    year: "Nov 2025",
    certificateUrl: "/Sertifikat/Sertifikat Finalis CMD USK 2025.pdf",
    thumbnail: "/Sertifikat/thumbnails/cmd-usk-2025.jpg",
  },
  {
    id: "kmipn-vi",
    title: "Finalis – Hackathon KMIPN VI (No. 1232/PL3/KM.05/03/2024)",
    issuer: "Politeknik Negeri Jakarta",
    year: "Mar 2024",
    certificateUrl: "/Sertifikat/Sertifikat Finalis KMIPN 2024.pdf",
    thumbnail: "/Sertifikat/thumbnails/kmipn-2024.jpg",
  },
  {
    id: "ukm-policy-cert",
    title: "Sertifikat Pengurus UKM POLICY — Ketua Bidang Pemrograman",
    issuer: "Politeknik Negeri Lhokseumawe",
    year: "2023 — 2024",
    certificateUrl:
      "/Sertifikat/Sertifikat Pengurus UKM POLICY -  Muhammad Kholis_rotated.pdf",
    thumbnail: "/Sertifikat/thumbnails/ukm-policy-2023-2024.jpg",
  },
]

export const documentationPhotos: DocumentationPhoto[] = [
  {
    src: "/Dokumentasi/kmipn.webp",
    caption: {
      en: "Finalist at Hackathon KMIPN VI — Politeknik Negeri Jakarta (2024)",
      id: "Finalis Hackathon KMIPN VI — Politeknik Negeri Jakarta (2024)",
    },
  },
  {
    src: "/Dokumentasi/komitpnl.webp",
    caption: {
      en: "Digihub Division — Komit PNL Creative & Branding Team (2024–2025)",
      id: "Divisi Digihub — Tim Kreatif & Branding Komit PNL (2024–2025)",
    },
  },
  {
    src: "/Dokumentasi/ukmpolicy.webp",
    caption: {
      en: "UKM POLICY (Linux Community) — Politeknik Negeri Lhokseumawe",
      id: "UKM POLICY (Linux Community) — Politeknik Negeri Lhokseumawe",
    },
  },
]
