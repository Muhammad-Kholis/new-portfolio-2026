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
    slug: "zellopos-sistem-pos-umkm",
    title: {
      en: "ZelloPOS – MSME Point of Sale System",
      id: "ZelloPOS – Sistem POS UMKM",
    },
    subtitle: {
      en: "Cross-platform POS for MSMEs with real-time inventory and multi-platform sync.",
      id: "Sistem Point of Sale (POS) lintas platform untuk UMKM dengan inventaris waktu nyata.",
    },
    discipline: "it",
    year: 2026,
    client: "Google Play Store & Web",
    role: { en: "Full-Stack & Mobile Developer", id: "Full-Stack & Mobile Developer" },
    status: "In Production",
    featured: true,
    coverImage: "/Portfolio/webportfolio.webp",
    tags: ["Flutter", "Next.js", "Supabase", "POS", "Mobile"],
    techStack: ["Flutter", "Dart", "Next.js", "Supabase", "PostgreSQL"],
    liveUrl: "https://kholis.vercel.app",
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Cross-platform Point of Sale (POS) system built for MSMEs, featuring real-time inventory tracking, secure transaction processing, and unified multi-platform synchronization. Published on Google Play Store.",
      id: "Sistem Point of Sale (POS) lintas platform yang dirancang untuk UMKM, menampilkan pelacakan inventaris waktu nyata, pemrosesan transaksi yang aman, serta sinkronisasi multi-platform terpadu. Dipublikasikan di Google Play Store.",
    },
    challenge: {
      en: "Small businesses needed an affordable cashier app that stays synchronized between mobile Android devices and web admin dashboards.",
      id: "Pelaku UMKM membutuhkan aplikasi kasir yang tetap tersinkronisasi antara perangkat kasir Android dan dasbor admin berbasis web.",
    },
    solution: {
      en: "Built a unified Supabase backend powering both the Flutter mobile app and Next.js web dashboard with real-time stock updates.",
      id: "Membangun backend Supabase terpadu yang menghubungkan aplikasi mobile Flutter dan dasbor web Next.js dengan pembaruan stok real-time.",
    },
    architecture: {
      en: "Flutter mobile client + Next.js web portal connected to Supabase Postgres with row-level security and real-time subscriptions.",
      id: "Klien mobile Flutter + portal web Next.js yang terhubung ke Supabase Postgres dengan row-level security dan real-time subscriptions.",
    },
    metrics: [
      { label: { en: "Platform", id: "Platform" }, value: "Play Store & Web" },
      { label: { en: "Sync Mode", id: "Mode Sinkron" }, value: "Real-time" },
      { label: { en: "Target", id: "Target" }, value: "UMKM / F&B" },
    ],
  },
  {
    slug: "parzello-website",
    title: {
      en: "Parzello Digital Agency Website",
      id: "Parzello Website",
    },
    subtitle: {
      en: "Official web presence for Parzello digital agency with clean modern UI.",
      id: "Situs web resmi untuk agensi digital Parzello dengan desain UI modern dan bersih.",
    },
    discipline: "design",
    year: 2025,
    client: "Parzello Agency",
    role: { en: "UI/UX & Frontend Developer", id: "UI/UX & Frontend Developer" },
    status: "Completed",
    featured: true,
    coverImage: "/Portfolio/parzelloweb.webp",
    tags: ["Next.js", "Tailwind CSS", "UI/UX", "Figma"],
    deliverables: ["Landing Page UI", "Responsive Web Build", "Visual Identity System"],
    palette: ["#09090B", "#F4F4F5", "#6366F1", "#14B8A6"],
    overview: {
      en: "Official website for Parzello digital agency showcasing services, case studies, and conversion-focused UI design.",
      id: "Situs web resmi untuk agensi digital Parzello yang menampilkan layanan, portofolio, dan desain UI yang modern serta bersih.",
    },
    challenge: {
      en: "Communicating agency capabilities clearly while maintaining fast page loads and clean visual hierarchy.",
      id: "Menyampaikan kapabilitas agensi secara jelas sekaligus menjaga kecepatan akses dan hierarki visual yang rapi.",
    },
    solution: {
      en: "Designed in Figma and implemented with Next.js and Tailwind CSS for responsive typography and crisp component spacing.",
      id: "Dirancang di Figma dan diimplementasikan menggunakan Next.js dan Tailwind CSS dengan tipografi responsif serta tata letak yang presisi.",
    },
    gallery: [
      {
        src: "/Portfolio/parzelloweb.webp",
        caption: { en: "Parzello Agency Website Showcase", id: "Tampilan Website Agensi Parzello" },
      },
    ],
  },
  {
    slug: "ticzy-money-tracker-app",
    title: {
      en: "Ticzy – Money Tracker App",
      id: "Ticzy – Aplikasi Pelacak Keuangan",
    },
    subtitle: {
      en: "Personal finance & productivity mobile app with budgets and interactive analytics.",
      id: "Aplikasi mobile pelacak keuangan pribadi dengan anggaran bulanan dan analitik interaktif.",
    },
    discipline: "it",
    year: 2025,
    client: "Mobile App",
    role: { en: "Mobile Developer & UI Designer", id: "Mobile Developer & UI Designer" },
    status: "Completed",
    featured: true,
    coverImage: "/Portfolio/ticzy.webp",
    tags: ["Flutter", "Firebase", "Mobile", "Analytics"],
    techStack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Personal money tracker application equipped with comprehensive transaction logging, monthly budget controls, and interactive financial analytics.",
      id: "Aplikasi money tracker pribadi yang dilengkapi dengan pencatatan transaksi komprehensif, kontrol anggaran bulanan, dan analitik keuangan interaktif.",
    },
    challenge: {
      en: "Making daily expense logging fast enough to encourage consistent habit building.",
      id: "Membuat pencatatan pengeluaran harian cukup cepat dan praktis agar pengguna konsisten mencatat setiap hari.",
    },
    solution: {
      en: "Created a streamlined Flutter interface backed by Firebase real-time sync and visual monthly spending charts.",
      id: "Merancang antarmuka Flutter yang ringkas dengan sinkronisasi real-time Firebase serta grafik pengeluaran bulanan yang interaktif.",
    },
    architecture: {
      en: "Flutter state-managed mobile architecture with Cloud Firestore offline persistence.",
      id: "Arsitektur mobile Flutter dengan dukungan penyimpanan offline Cloud Firestore.",
    },
  },
  {
    slug: "ukm-policy-website",
    title: {
      en: "UKM POLICY Official Website",
      id: "Website Resmi UKM POLICY",
    },
    subtitle: {
      en: "Responsive organization portal for Politeknik Linux Community with dynamic content.",
      id: "Situs web responsif resmi untuk Unit Kegiatan Mahasiswa Politeknik Linux Community.",
    },
    discipline: "it",
    year: 2024,
    client: "UKM POLICY — PNL",
    role: { en: "Head of Programming & Web Dev", id: "Ketua Bidang Pemrograman & Web Dev" },
    status: "Completed",
    featured: true,
    coverImage: "/Portfolio/webpolicy.webp",
    tags: ["Next.js", "Tailwind CSS", "Community", "Web"],
    techStack: ["Next.js", "React", "Tailwind CSS"],
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Official responsive website for Politeknik Linux Community (UKM POLICY) supporting dynamic event, article, and organization content management.",
      id: "Situs web responsif resmi untuk Unit Kegiatan Mahasiswa Politeknik Linux Community dengan manajemen konten dinamis.",
    },
    challenge: {
      en: "The student community needed a central hub for open-source workshops, member onboarding, and event announcements.",
      id: "Organisasi membutuhkan pusat informasi terpadu untuk agenda workshop open-source, pendaftaran anggota, dan publikasi kegiatan.",
    },
    solution: {
      en: "Built and maintained the organization web portal using Next.js and Tailwind CSS during the 2023–2024 term.",
      id: "Membangun dan memelihara portal web organisasi menggunakan Next.js dan Tailwind CSS selama periode kepengurusan 2023–2024.",
    },
    architecture: {
      en: "Next.js web application with responsive Tailwind CSS layout.",
      id: "Aplikasi web Next.js dengan tata letak responsif Tailwind CSS.",
    },
  },
  {
    slug: "sistem-erp-pt-semadam",
    title: {
      en: "PT Semadam ERP System",
      id: "Sistem ERP PT Semadam",
    },
    subtitle: {
      en: "Web-based Enterprise Resource Planning for inventory, transactions, and reporting.",
      id: "Sistem web ERP terintegrasi untuk inventaris, transaksi, dan pelaporan bisnis.",
    },
    discipline: "it",
    year: 2025,
    client: "PT Semadam",
    role: { en: "Full-Stack Web Developer", id: "Full-Stack Web Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/images/project-it-emr.svg",
    tags: ["Next.js", "Supabase", "ERP", "RBAC"],
    techStack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Enterprise Resource Planning (ERP) web system for PT Semadam designed to streamline core business operations, featuring integrated modules for inventory, transactions, and role-based reporting.",
      id: "Sistem web Enterprise Resource Planning (ERP) untuk PT Semadam guna menyederhanakan operasional bisnis inti, menampilkan modul terintegrasi untuk inventaris, transaksi, dan pelaporan dengan kontrol akses berbasis peran.",
    },
    challenge: {
      en: "Manual tracking across inventory and transaction departments caused reporting delays and inconsistent access control.",
      id: "Pencatatan manual di bagian inventaris dan transaksi menyebabkan keterlambatan laporan dan kontrol akses yang kurang terstruktur.",
    },
    solution: {
      en: "Delivered a modular Next.js + Supabase web application with role-based access control (RBAC) and automated operational reports.",
      id: "Menghadirkan aplikasi web modular Next.js + Supabase dengan kontrol akses berbasis peran (RBAC) serta laporan operasional otomatis.",
    },
    architecture: {
      en: "Next.js App Router with Supabase Auth, Postgres relational schema, and role-scoped policies.",
      id: "Next.js App Router dengan Supabase Auth, skema relasional Postgres, dan kebijakan akses berbasis peran.",
    },
  },
  {
    slug: "centrepoint-policy-app",
    title: {
      en: "Centrepoint – POLICY Community App",
      id: "Centrepoint – Aplikasi Komunitas POLICY",
    },
    subtitle: {
      en: "Mobile community management app for POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Aplikasi mobile manajemen komunitas untuk organisasi POLICY di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "it",
    year: 2024,
    client: "UKM POLICY — PNL",
    role: { en: "Mobile Developer", id: "Mobile Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/centrepoint.webp",
    tags: ["Flutter", "Firebase", "Mobile", "Community"],
    techStack: ["Flutter", "Dart", "Firebase"],
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Community management mobile application built with Flutter and Firebase for members of UKM POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Aplikasi manajemen komunitas berbasis mobile untuk organisasi POLICY di Politeknik Negeri Lhokseumawe.",
    },
    challenge: {
      en: "Coordinating member attendance, announcements, and internal activities across divisions.",
      id: "Mengkoordinasikan absensi anggota, pengumuman, dan aktivitas internal antar divisi.",
    },
    solution: {
      en: "Developed a dedicated Flutter mobile app integrated with Firebase for real-time member updates.",
      id: "Mengembangkan aplikasi mobile Flutter khusus yang terintegrasi dengan Firebase untuk pembaruan anggota secara real-time.",
    },
    architecture: {
      en: "Flutter mobile client connected to Firebase Authentication and Firestore.",
      id: "Klien mobile Flutter yang terhubung dengan Firebase Authentication dan Firestore.",
    },
  },
  {
    slug: "e-konsul-pnl",
    title: {
      en: "E-Konsul PNL",
      id: "E-Konsul PNL",
    },
    subtitle: {
      en: "Academic consultation mobile app UI & build for students and lecturers at PNL.",
      id: "Aplikasi konsultasi akademik untuk mahasiswa dan dosen di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "design",
    year: 2024,
    client: "Politeknik Negeri Lhokseumawe",
    role: { en: "UI/UX & Mobile Developer", id: "UI/UX & Mobile Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/ekonsul.webp",
    tags: ["Flutter", "Firebase", "UI/UX", "Education"],
    deliverables: ["Mobile UI/UX Prototype", "Consultation Booking Flow", "Flutter Implementation"],
    palette: ["#18181B", "#F4F4F5", "#0EA5E9", "#10B981"],
    overview: {
      en: "Consultation app connecting students and lecturers at Politeknik Negeri Lhokseumawe with structured scheduling and chat.",
      id: "Aplikasi konsultasi yang menghubungkan mahasiswa dan dosen di Politeknik Negeri Lhokseumawe secara terstruktur.",
    },
    challenge: {
      en: "Students often struggled to track lecturer availability for thesis and academic guidance.",
      id: "Mahasiswa sering kesulitan memantau jadwal ketersediaan dosen untuk bimbingan tugas akhir maupun akademik.",
    },
    solution: {
      en: "Designed a clear mobile consultation flow in Figma and built it with Flutter and Firebase.",
      id: "Merancang alur konsultasi mobile yang jelas di Figma dan membangunnya menggunakan Flutter serta Firebase.",
    },
    gallery: [
      {
        src: "/Portfolio/ekonsul.webp",
        caption: { en: "E-Konsul Mobile Interface", id: "Antarmuka Mobile E-Konsul" },
      },
    ],
  },
  {
    slug: "emergency-center-emter",
    title: {
      en: "Emergency Center (EMTER)",
      id: "Emergency Center (EMTER)",
    },
    subtitle: {
      en: "Emergency response mobile app with real-time chat, maps, and quick call.",
      id: "Aplikasi tanggap darurat dengan fitur obrolan real-time, peta, dan panggilan cepat.",
    },
    discipline: "it",
    year: 2024,
    client: "Mobile App Project",
    role: { en: "Mobile Developer", id: "Mobile Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/emter.webp",
    tags: ["Flutter", "Firebase", "Maps", "Real-time"],
    techStack: ["Flutter", "Firebase", "Maps Integration"],
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Emergency response mobile application featuring real-time chat, live location maps, and one-tap quick call functionality.",
      id: "Aplikasi mobile tanggap darurat yang dilengkapi fitur obrolan real-time, peta lokasi, serta panggilan cepat.",
    },
    challenge: {
      en: "Emergency reporting requires minimal steps and instant location sharing.",
      id: "Pelaporan kondisi darurat membutuhkan langkah sesingkat mungkin serta berbagi lokasi secara instan.",
    },
    solution: {
      en: "Implemented quick-call triggers, map coordinates, and Firebase real-time messaging in Flutter.",
      id: "Mengimplementasikan tombol panggilan cepat, integrasi peta, dan pesan real-time Firebase pada Flutter.",
    },
    architecture: {
      en: "Flutter mobile app with Firebase real-time database and location services.",
      id: "Aplikasi mobile Flutter dengan Firebase real-time database dan layanan lokasi.",
    },
  },
  {
    slug: "sipaling-delivery",
    title: {
      en: "Sipaling Delivery App",
      id: "Sipaling Delivery App",
    },
    subtitle: {
      en: "Modern UI/UX mobile delivery app built with Flutter and Dart.",
      id: "Aplikasi mobile pengantaran dengan fokus UI/UX modern menggunakan Flutter & Dart.",
    },
    discipline: "design",
    year: 2023,
    client: "Mobile UI/UX Showcase",
    role: { en: "Flutter & UI Designer", id: "Flutter & UI Designer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/sipaling.webp",
    tags: ["Flutter", "Dart", "UI/UX", "Mobile"],
    deliverables: ["Mobile UI Kit", "Order Tracking Screens", "Flutter Prototype"],
    palette: ["#18181B", "#F43F5E", "#F4F4F5", "#27272A"],
    overview: {
      en: "Mobile delivery application project built with Flutter focusing on clean, modern UI/UX patterns and smooth ordering flows.",
      id: "Proyek aplikasi mobile pengantaran yang dibangun dengan Flutter dengan fokus pada pola UI/UX modern dan alur pemesanan yang mulus.",
    },
    challenge: {
      en: "Balancing dense delivery tracking status with an approachable, uncluttered mobile layout.",
      id: "Menyeimbangkan informasi status pengiriman yang detail dengan tampilan mobile yang ringkas dan nyaman dilihat.",
    },
    solution: {
      en: "Crafted modular card components and clear step indicators using Flutter custom widgets.",
      id: "Merancang komponen kartu modular dan indikator tahapan yang jelas menggunakan widget kustom Flutter.",
    },
    gallery: [
      {
        src: "/Portfolio/sipaling.webp",
        caption: { en: "Sipaling Delivery Mobile Screens", id: "Tampilan Layar Sipaling Delivery" },
      },
    ],
  },
  {
    slug: "personal-portfolio-v1",
    title: {
      en: "Personal Portfolio Website v1",
      id: "Website Portfolio Personal v1",
    },
    subtitle: {
      en: "Previous personal portfolio built with Next.js, Tailwind CSS, and MDX.",
      id: "Website portfolio personal sebelumnya yang dibangun dengan Next.js, Tailwind CSS, dan MDX.",
    },
    discipline: "it",
    year: 2024,
    client: "Personal Project",
    role: { en: "Designer & Developer", id: "Desainer & Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/webportfolio.webp",
    tags: ["Next.js", "Tailwind CSS", "MDX", "Web"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    liveUrl: "https://kholis.vercel.app",
    repoUrl: "https://github.com/TissuGalon",
    overview: {
      en: "Personal portfolio website built with Next.js and Tailwind CSS to showcase early web, mobile, and UI/UX case studies.",
      id: "Website portfolio personal yang dibangun dengan Next.js dan Tailwind CSS untuk menampilkan karya web, mobile, dan UI/UX.",
    },
    challenge: {
      en: "Creating a fast, lightweight personal site that highlights both engineering and design work.",
      id: "Membangun situs personal yang cepat dan ringan untuk menonjolkan karya engineering sekaligus desain.",
    },
    solution: {
      en: "Leveraged Next.js static generation and Tailwind CSS utility styling for crisp, fast-loading pages.",
      id: "Memanfaatkan static generation Next.js dan utilitas Tailwind CSS untuk halaman yang responsif dan cepat.",
    },
    architecture: {
      en: "Next.js App Router deployed on Vercel.",
      id: "Next.js App Router yang di-deploy di Vercel.",
    },
  },
  {
    slug: "komit-pnl-digihub-creative",
    title: {
      en: "Komit PNL — Digihub Visual & Branding",
      id: "Komit PNL — Aset Visual & Branding Digihub",
    },
    subtitle: {
      en: "Creative visual assets, event publications, and digital branding materials.",
      id: "Perancangan aset visual kreatif, materi publikasi digital, dan branding organisasi.",
    },
    discipline: "design",
    year: 2025,
    client: "Komit PNL",
    role: { en: "Digihub Division Member", id: "Anggota Divisi Digihub" },
    status: "Completed",
    featured: false,
    coverImage: "/Dokumentasi/komitpnl.webp",
    tags: ["Photoshop", "Canva", "Figma", "Branding"],
    deliverables: ["Event Posters", "Social Media Kits", "Digital Branding Assets"],
    palette: ["#18181B", "#F59E0B", "#E11D48", "#FAFAFA"],
    overview: {
      en: "Designed high-quality creative visual assets and digital publication materials supporting organization events and branding at Politeknik Negeri Lhokseumawe.",
      id: "Merancang dan menyediakan aset visual kreatif serta materi publikasi digital berkualitas tinggi untuk mendukung seluruh kegiatan dan branding organisasi.",
    },
    challenge: {
      en: "Maintaining a cohesive visual identity across diverse campus tech events and social channels.",
      id: "Menjaga konsistensi identitas visual di berbagai kegiatan teknologi kampus dan kanal media sosial.",
    },
    solution: {
      en: "Built reusable visual templates and publication kits using Photoshop, Figma, and Canva.",
      id: "Membuat templat visual dan paket publikasi yang konsisten menggunakan Photoshop, Figma, dan Canva.",
    },
    gallery: [
      {
        src: "/Dokumentasi/komitpnl.webp",
        caption: { en: "Komit PNL Team & Digihub Documentation", id: "Dokumentasi Tim Komit PNL & Digihub" },
      },
    ],
  },
]

export const monthlyOutputData = [
  { month: "2026-01", it: 2, design: 1, media: 1 },
  { month: "2026-02", it: 3, design: 2, media: 1 },
  { month: "2026-03", it: 2, design: 2, media: 2 },
  { month: "2026-04", it: 4, design: 1, media: 1 },
  { month: "2026-05", it: 3, design: 2, media: 2 },
  { month: "2026-06", it: 4, design: 2, media: 1 },
]
