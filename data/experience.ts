import type { LocalizedText } from "./i18n"

export interface ExperienceItem {
  id: string
  period: string
  title: LocalizedText
  organization: string
  type: "work" | "freelance" | "education"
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
}

export const experienceList: ExperienceItem[] = [
  {
    id: "karsa",
    period: "2024 — Present",
    title: {
      en: "Founder, Lead Engineer & Creative Director",
      id: "Pendiri, Lead Engineer & Direktur Kreatif",
    },
    organization: "Karsa Studio",
    type: "freelance",
    description: {
      en: "Leading end-to-end web application builds, design systems, and commercial photo/video production for startups and SMEs.",
      id: "Memimpin pengembangan aplikasi web menyeluruh, sistem desain, serta produksi foto/video komersial untuk startup dan UMKM.",
    },
  },
  {
    id: "nusantara-health",
    period: "2022 — 2024",
    title: {
      en: "Backend & Systems Software Engineer",
      id: "Backend & Systems Software Engineer",
    },
    organization: "Nusantara Health Group",
    type: "work",
    description: {
      en: "Modernized clinical EMR services across 7 units, introduced automated integration testing, and maintained 99.95% uptime.",
      id: "Memodernisasi layanan rekam medis di 7 unit klinik, membangun pengujian integrasi otomatis, dan menjaga uptime 99.95%.",
    },
  },
  {
    id: "visual-freelance",
    period: "2021 — 2022",
    title: {
      en: "Video Editor & Commercial Photographer",
      id: "Video Editor & Fotografer Komersial",
    },
    organization: "Independent / Agency Partner",
    type: "freelance",
    description: {
      en: "Delivered campaign reels, product photography, and event highlight films for F&B and lifestyle brands.",
      id: "Mengerjakan video kampanye, fotografi produk, dan film dokumentasi acara untuk berbagai brand F&B dan gaya hidup.",
    },
  },
  {
    id: "education-cs",
    period: "2018 — 2022",
    title: {
      en: "B.Sc. in Informatics Engineering",
      id: "S.Kom. Teknik Informatika",
    },
    organization: "Institut Teknologi Nusantara",
    type: "education",
    description: {
      en: "Focused on distributed systems, human-computer interaction, and led the campus multimedia & film club.",
      id: "Berfokus pada sistem terdistribusi, interaksi manusia-komputer, serta memimpin komunitas multimedia dan film kampus.",
    },
  },
]

export const gearCategories: GearCategory[] = [
  {
    id: "workstation",
    title: {
      en: "Dev & Post-Production Workstation",
      id: "Workstation Dev & Pasca-Produksi",
    },
    items: [
      {
        name: "MacBook Pro 14\" M3 Pro (36GB)",
        note: { en: "Primary coding, Figma & DaVinci Resolve machine", id: "Perangkat utama untuk coding, Figma & DaVinci Resolve" },
      },
      {
        name: "Custom Linux / Windows Dual-Boot Rig",
        note: { en: "Ryzen 9, RTX 4070 Ti, 64GB RAM for 3D & Docker", id: "Ryzen 9, RTX 4070 Ti, 64GB RAM untuk 3D & Docker" },
      },
      {
        name: "27\" 4K Calibrated IPS Display",
        note: { en: "100% sRGB / 98% DCI-P3 color grading reference", id: "Referensi warna 100% sRGB / 98% DCI-P3" },
      },
    ],
  },
  {
    id: "camera-audio",
    title: {
      en: "Camera, Lenses & Lighting",
      id: "Kamera, Lensa & Pencahayaan",
    },
    items: [
      {
        name: "Sony A7 IV & Sony FX3",
        note: { en: "Hybrid stills & 10-bit 4:2:2 cinema bodies", id: "Bodi hybrid foto & sinema 10-bit 4:2:2" },
      },
      {
        name: "FE 35mm f/1.4 GM & 24-70mm f/2.8 GM II",
        note: { en: "Primary street, portrait, and documentary glass", id: "Lensa utama untuk street, potret, dan dokumenter" },
      },
      {
        name: "DJI RS3 Pro + Aputure 300d II + Sennheiser MKH",
        note: { en: "Stabilization, soft key lighting & broadcast audio", id: "Stabilisasi, pencahayaan lembut & audio siaran" },
      },
    ],
  },
]

export const certificationsList: CertificationItem[] = [
  {
    id: "aws",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    year: "2025",
  },
  {
    id: "davinci",
    title: "DaVinci Resolve Certified Colorist",
    issuer: "Blackmagic Design",
    year: "2024",
  },
  {
    id: "figma",
    title: "Design Systems & Accessibility Specialist",
    issuer: "Interaction Design Foundation",
    year: "2024",
  },
]
