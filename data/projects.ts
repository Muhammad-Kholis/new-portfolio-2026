import type { LocalizedText } from "./i18n"

export type Discipline =
  | "it"
  | "design"
  | "editing"
  | "photography"
  | "videography"

export type ProjectStatus = "Completed" | "In Production" | "Case Study"

interface BaseProject {
  slug: string
  title: LocalizedText
  subtitle: LocalizedText
  discipline: Discipline
  year: number
  client: string
  role: LocalizedText
  status: ProjectStatus
  featured?: boolean
  coverImage: string
  tags: string[]
  overview: LocalizedText
  challenge: LocalizedText
  solution: LocalizedText
  metrics?: { label: LocalizedText; value: string }[]
}

export interface ITProject extends BaseProject {
  discipline: "it"
  techStack: string[]
  liveUrl?: string
  repoUrl?: string
  architecture: LocalizedText
}

export interface DesignProject extends BaseProject {
  discipline: "design"
  deliverables: string[]
  figmaUrl?: string
  palette: string[]
  gallery: { src: string; caption: LocalizedText }[]
}

export interface PhotographyProject extends BaseProject {
  discipline: "photography"
  location: string
  exif: {
    camera: string
    lens: string
    focalLength: string
    aperture: string
    shutterSpeed: string
    iso: string
  }
  gallery: { src: string; caption: LocalizedText }[]
}

export interface VideoProject extends BaseProject {
  discipline: "editing" | "videography"
  duration: string
  aspectRatio: string
  videoUrl: string
  software: string[]
  gear: string[]
}

export type Project =
  | ITProject
  | DesignProject
  | PhotographyProject
  | VideoProject

export const projectsData: Project[] = [
  {
    slug: "klinik-core-emr-platform",
    title: {
      en: "KlinikCore EMR & Scheduling Platform",
      id: "Platform Rekam Medis & Jadwal KlinikCore",
    },
    subtitle: {
      en: "Multi-clinic patient records, queue orchestration, and billing API.",
      id: "Sistem rekam medis multi-klinik, antrean real-time, dan API penagihan.",
    },
    discipline: "it",
    year: 2026,
    client: "Nusantara Health Group",
    role: { en: "Lead Full-Stack Engineer", id: "Lead Full-Stack Engineer" },
    status: "In Production",
    featured: true,
    coverImage: "/images/project-it-emr.svg",
    tags: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Docker"],
    techStack: ["Next.js 16", "TypeScript", "Laravel 11", "PostgreSQL", "Redis", "Docker"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    overview: {
      en: "Architected an end-to-end clinical operations platform serving 7 outpatient units with sub-100ms queue updates and zero-downtime deployment pipelines.",
      id: "Merancang platform operasional klinik yang melayani 7 unit rawat jalan dengan pembaruan antrean di bawah 100ms dan pipeline deployment tanpa downtime.",
    },
    challenge: {
      en: "Legacy spreadsheets caused duplicate patient records and slow doctor handoffs during peak morning hours.",
      id: "Penggunaan spreadsheet lama menyebabkan duplikasi data pasien dan lambatnya serah terima antar poli saat jam sibuk.",
    },
    solution: {
      en: "Separated core domain logic into a clean service layer backed by PostgreSQL transactions, Redis pub/sub queue sync, and automated integration tests.",
      id: "Memisahkan logika domain ke dalam service layer terstruktur dengan transaksi PostgreSQL, sinkronisasi antrean Redis pub/sub, dan pengujian otomatis.",
    },
    architecture: {
      en: "Next.js App Router frontend communicating via typed REST/JSON endpoints to a modular Laravel API cluster behind Nginx & Docker.",
      id: "Frontend Next.js App Router yang terhubung melalui REST/JSON bertipe ke klaster API Laravel modular di belakang Nginx & Docker.",
    },
    metrics: [
      { label: { en: "Clinical Units", id: "Unit Klinik" }, value: "7" },
      { label: { en: "Avg. Check-in", id: "Rata-rata Check-in" }, value: "18s" },
      { label: { en: "Uptime", id: "Uptime" }, value: "99.95%" },
    ],
  },
  {
    slug: "karsa-commerce-design-system",
    title: {
      en: "Karsa Commerce Design System",
      id: "Sistem Desain Karsa Commerce",
    },
    subtitle: {
      en: "Editorial e-commerce UI kit, token architecture, and brand identity.",
      id: "UI kit e-commerce bergaya editorial, arsitektur token, dan identitas merek.",
    },
    discipline: "design",
    year: 2026,
    client: "Karsa Retail",
    role: { en: "Product & Brand Designer", id: "Product & Brand Designer" },
    status: "Completed",
    featured: true,
    coverImage: "/images/project-design-system.svg",
    tags: ["UI/UX", "Design System", "Figma", "Branding"],
    deliverables: ["Design Tokens", "48+ Figma Components", "Brand Guidelines", "Responsive Checkout Flow"],
    figmaUrl: "https://figma.com",
    palette: ["#18181B", "#F4F4F5", "#0EA5E9", "#E11D48"],
    overview: {
      en: "Built a unified design system bridging Figma variables directly with Tailwind CSS v4 tokens for consistent storefront and admin experiences.",
      id: "Membangun sistem desain terpadu yang menghubungkan variabel Figma langsung dengan token Tailwind CSS v4 untuk konsistensi storefront dan admin.",
    },
    challenge: {
      en: "Three product squads shipped inconsistent spacing, typography, and checkout states across web and mobile.",
      id: "Tiga tim produk merilis komponen dengan jarak, tipografi, dan alur checkout yang tidak konsisten antara web dan mobile.",
    },
    solution: {
      en: "Established semantic color/radius tokens, accessible form primitives, and interactive Figma prototypes tested with 12 shoppers.",
      id: "Menetapkan token warna dan radius semantik, komponen formulir yang aksesibel, serta prototipe interaktif Figma yang diuji bersama 12 pengguna.",
    },
    gallery: [
      {
        src: "/images/project-design-system.svg",
        caption: { en: "Component Token Matrix & Typography Scale", id: "Matriks Token Komponen & Skala Tipografi" },
      },
      {
        src: "/images/project-it-emr.svg",
        caption: { en: "Checkout & Order Summary Interface", id: "Antarmuka Checkout & Ringkasan Pesanan" },
      },
    ],
  },
  {
    slug: "senja-coffee-commercial-reel",
    title: {
      en: "Senja Roastery — Brand Launch Film",
      id: "Senja Roastery — Film Peluncuran Merek",
    },
    subtitle: {
      en: "60-second commercial edit, sound design, and ACES color grade.",
      id: "Penyuntingan komersial 60 detik, tata suara, dan color grading ACES.",
    },
    discipline: "editing",
    year: 2025,
    client: "Senja Roastery",
    role: { en: "Lead Video Editor & Colorist", id: "Lead Video Editor & Colorist" },
    status: "Completed",
    featured: true,
    coverImage: "/images/project-editing-reel.svg",
    tags: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Commercial"],
    duration: "01:04",
    aspectRatio: "16:9 & 9:16",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    software: ["DaVinci Resolve Studio", "Adobe Premiere Pro", "After Effects"],
    gear: ["Calibrated OLED Reference Monitor", "Audio Interface + Studio Monitors"],
    overview: {
      en: "Edited and graded a multi-format launch campaign designed for YouTube hero placement and vertical social cutdowns.",
      id: "Menyunting dan melakukan color grading kampanye peluncuran multi-format untuk tayangan utama YouTube dan potongan vertikal media sosial.",
    },
    challenge: {
      en: "Mixed camera logs (S-Log3 and C-Log2) shot under tungsten cafe lighting needed a cohesive filmic look.",
      id: "Rekaman dari dua kamera berbeda (S-Log3 dan C-Log2) di bawah pencahayaan kafe tungsten perlu disatukan menjadi nuansa film yang konsisten.",
    },
    solution: {
      en: "Normalized color spaces in DaVinci Resolve CST nodes, built custom rhythmic sound risers, and delivered kinetic title cards in After Effects.",
      id: "Menyamakan ruang warna melalui node CST di DaVinci Resolve, merancang transisi audio ritmis, dan membuat tipografi gerak di After Effects.",
    },
  },
  {
    slug: "jakarta-monochrome-street-series",
    title: {
      en: "Jakarta After Rain — Editorial Series",
      id: "Jakarta Setelah Hujan — Seri Editorial",
    },
    subtitle: {
      en: "Architectural shadows, wet asphalt reflections, and candid street portraits.",
      id: "Bayangan arsitektur, pantulan aspal basah, dan potret jalanan candid.",
    },
    discipline: "photography",
    year: 2025,
    client: "Personal Editorial",
    role: { en: "Photographer & Retoucher", id: "Fotografer & Retoucher" },
    status: "Completed",
    featured: true,
    coverImage: "/images/project-photo-street.svg",
    tags: ["Street", "Editorial", "Lightroom", "35mm"],
    location: "Sudirman & Kota Tua, Jakarta",
    exif: {
      camera: "Sony A7 IV",
      lens: "FE 35mm f/1.4 GM",
      focalLength: "35mm",
      aperture: "f/2.0",
      shutterSpeed: "1/500s",
      iso: "400",
    },
    overview: {
      en: "A 16-frame editorial photo essay capturing late-afternoon commuters and brutalist geometry across central Jakarta right after monsoon rain.",
      id: "Esai foto editorial berisi 16 bingkai yang menangkap aktivitas komuter sore dan geometri arsitektur Jakarta Pusat sesaat setelah hujan.",
    },
    challenge: {
      en: "Balancing high-contrast neon reflections with deep shadow detail in fast-moving street scenes.",
      id: "Menyeimbangkan pantulan neon berkontras tinggi dengan detail bayangan pada adegan jalanan yang bergerak cepat.",
    },
    solution: {
      en: "Shot in 14-bit uncompressed RAW with highlight-weighted metering and subtle split-toned grading in Lightroom Classic.",
      id: "Memotret dalam format RAW 14-bit dengan metering prioritas highlight serta grading split-tone halus di Lightroom Classic.",
    },
    gallery: [
      {
        src: "/images/project-photo-street.svg",
        caption: { en: "Frame 01 — Dukuh Atas Crossing", id: "Bingkai 01 — Penyeberangan Dukuh Atas" },
      },
      {
        src: "/images/project-video-doc.svg",
        caption: { en: "Frame 02 — Glass Canopy Reflections", id: "Bingkai 02 — Pantulan Kanopi Kaca" },
      },
    ],
  },
  {
    slug: "archipelago-craft-documentary",
    title: {
      en: "Archipelago Craft — Mini Documentary",
      id: "Kriya Nusantara — Dokumenter Pendek",
    },
    subtitle: {
      en: "Director of Photography & handheld gimbal cinematography in Yogyakarta.",
      id: "Director of Photography & sinematografi gimbal handheld di Yogyakarta.",
    },
    discipline: "videography",
    year: 2025,
    client: "Loka Heritage",
    role: { en: "DOP & Videographer", id: "DOP & Videografer" },
    status: "Completed",
    featured: false,
    coverImage: "/images/project-video-doc.svg",
    tags: ["Cinematography", "Documentary", "Sony FX3", "Gimbal"],
    duration: "04:32",
    aspectRatio: "2.39:1 Anamorphic",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    software: ["DaVinci Resolve", "Sony Catalyst Browse"],
    gear: ["Sony FX3", "24-70mm f/2.8 GM II", "DJI RS3 Pro", "Aputure 300d II"],
    overview: {
      en: "Shot an intimate 4-minute portrait of traditional ceramic artisans, combining natural window light with motivated key lighting.",
      id: "Merekam potret dokumenter berdurasi 4 menit tentang perajin keramik tradisional dengan memadukan cahaya alami jendela dan key light terarah.",
    },
    challenge: {
      en: "Tight workshop spaces limited tripod footprints and required silent, agile camera movement.",
      id: "Ruang bengkel kerja yang sempit membatasi penggunaan tripod sehingga membutuhkan pergerakan kamera yang ringkas dan senyap.",
    },
    solution: {
      en: "Used a stripped-down FX3 gimbal rig with wireless lavalier audio and soft bounce diffusion to preserve authentic atmosphere.",
      id: "Menggunakan rig gimbal FX3 yang ringkas bersama mikrofon lavalier nirkabel dan difusi pantul lembut untuk menjaga keaslian suasana.",
    },
  },
  {
    slug: "devpulse-analytics-cli",
    title: {
      en: "DevPulse Telemetry & CLI",
      id: "DevPulse Telemetri & CLI",
    },
    subtitle: {
      en: "Lightweight build-time profiler and GitHub Actions reporter.",
      id: "Profiler waktu build ringan dan pelapor otomatis GitHub Actions.",
    },
    discipline: "it",
    year: 2024,
    client: "Open Source",
    role: { en: "Creator & Maintainer", id: "Pembuat & Pengelola" },
    status: "Case Study",
    featured: false,
    coverImage: "/images/project-it-emr.svg",
    tags: ["TypeScript", "Node.js", "CLI", "DevOps"],
    techStack: ["TypeScript", "Node.js", "PostgreSQL", "GitHub Actions"],
    repoUrl: "https://github.com",
    overview: {
      en: "A zero-config CLI that tracks CI duration regressions and posts concise PR summaries.",
      id: "CLI tanpa konfigurasi rumit yang melacak regresi durasi CI dan mengirim ringkasan singkat ke Pull Request.",
    },
    challenge: {
      en: "Teams rarely notice gradual CI slowdown until builds exceed 15 minutes.",
      id: "Tim sering kali baru menyadari perlambatan CI ketika durasi build sudah melewati 15 menit.",
    },
    solution: {
      en: "Streamed step timings into a compact time-series table and flagged >20% regressions automatically.",
      id: "Mengalirkan catatan waktu tiap langkah ke tabel time-series ringkas dan menandai regresi di atas 20% secara otomatis.",
    },
    architecture: {
      en: "Single-binary Node CLI posting signed JSON payloads to a lightweight serverless ingest endpoint.",
      id: "CLI Node ringkas yang mengirim payload JSON bertanda tangan ke endpoint ingest serverless.",
    },
  },
]

export const monthlyOutputData = [
  { month: "2026-01", it: 3, design: 2, media: 4 },
  { month: "2026-02", it: 4, design: 3, media: 3 },
  { month: "2026-03", it: 2, design: 4, media: 5 },
  { month: "2026-04", it: 5, design: 2, media: 4 },
  { month: "2026-05", it: 4, design: 3, media: 6 },
  { month: "2026-06", it: 6, design: 4, media: 5 },
]
