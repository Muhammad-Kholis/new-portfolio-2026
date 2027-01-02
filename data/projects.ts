import type { LocalizedText } from "./i18n"

export type Discipline =
  | "it"
  | "design"
  | "editing"
  | "photography"
  | "videography"

export function getProjectCategorySlug(
  discipline: Discipline
): "it" | "design" | "editing" | "photography" {
  return discipline === "videography" ? "editing" : discipline
}

export function getProjectHref(project: {
  slug: string
  discipline: Discipline
}): string {
  return `/projects/${getProjectCategorySlug(project.discipline)}/${project.slug}`
}

export type ProjectStatus = "Completed" | "In Production" | "Case Study"

interface BaseProject {
  slug: string
  title: LocalizedText
  subtitle: LocalizedText
  discipline: Discipline
  year: number
  period?: LocalizedText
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
  playStoreUrl?: string
  repoUrl?: string
  videoUrl?: string
  architecture: LocalizedText
  gallery?: { src: string; caption: LocalizedText }[]
  galleryLayout?: "carousel" | "grid"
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
    slug: "sipidie-sistem-informasi-pidie",
    title: {
      en: "Sipidie – Pidie Regency Information System",
      id: "Sipidie – Sistem Informasi Kabupaten Pidie",
    },
    subtitle: {
      en: "Regional digital service mobile app for Pidie Regency developed at Tapuga Tech, covering news, villages, tourism, local products, BUMDes, and government profile.",
      id: "Aplikasi mobile layanan informasi daerah Kabupaten Pidie yang dikembangkan saat bekerja di Tapuga Tech, mencakup berita, desa, wisata, produk unggulan, BUMDes, dan profil pemerintah.",
    },
    discipline: "it",
    year: 2026,
    period: { en: "August 2026", id: "Agustus 2026" },
    client: "Tapuga Tech — Kab. Pidie",
    role: { en: "Fullstack Developer", id: "Fullstack Developer" },
    status: "Completed",
    featured: true,
    coverImage: "/Portfolio/sipidie.webp",
    tags: ["Flutter", "Golang", "Next.js", "REST API", "Docker"],
    techStack: ["Flutter", "Dart", "Golang", "Next.js", "REST API", "Docker"],
    overview: {
      en: "Sipidie (Sistem Informasi Pidie) is a regional public information mobile application built during my tenure as Fullstack Developer at Tapuga Tech for the Government of Pidie Regency. It centralizes local news, village profiles, tourism destinations, flagship MSME products, village-owned enterprises (BUMDes), and regional government vision & mission into one accessible platform.",
      id: "Sipidie (Sistem Informasi Pidie) adalah aplikasi mobile informasi publik daerah yang dikembangkan saat saya bekerja sebagai Fullstack Developer di Tapuga Tech untuk Pemerintah Kabupaten Pidie. Aplikasi ini menyatukan berita daerah, profil desa, destinasi wisata, produk unggulan desa, BUMDes & unit usaha, serta profil visi dan misi pemerintah dalam satu platform yang mudah diakses.",
    },
    challenge: {
      en: "Citizens and visitors needed a unified, mobile-friendly gateway to discover verified regional news, village data, tourism spots, and local MSME products across districts in Pidie Regency.",
      id: "Masyarakat dan pengunjung membutuhkan satu pintu informasi mobile yang rapi untuk mengakses berita daerah, data desa, destinasi wisata, serta produk unggulan UMKM dari berbagai kecamatan di Kabupaten Pidie.",
    },
    solution: {
      en: "Developed cross-platform mobile features integrated with backend REST APIs, unified search and category filters across modules (news, villages, tourism, products, and BUMDes), and structured government profile pages using Tapuga Tech's Flutter, Golang, Next.js, and Docker workflow.",
      id: "Mengembangkan fitur aplikasi mobile lintas platform yang terintegrasi dengan layanan REST API backend, pencarian terpadu serta filter kategori di tiap modul (berita, desa, wisata, produk, dan BUMDes), serta halaman profil pemerintah menggunakan alur kerja Flutter, Golang, Next.js, dan Docker di Tapuga Tech.",
    },
    architecture: {
      en: "Cross-platform Flutter mobile client connected to Golang REST API services and Next.js web/admin interfaces, containerized and standardized with Docker.",
      id: "Klien mobile lintas platform Flutter yang terhubung dengan layanan REST API Golang dan antarmuka web/admin Next.js, serta distandarkan menggunakan Docker.",
    },
    metrics: [
      { label: { en: "Core Modules", id: "Modul Utama" }, value: "7 Fitur" },
      { label: { en: "Company", id: "Perusahaan" }, value: "Tapuga Tech" },
      { label: { en: "Target", id: "Target" }, value: "Kab. Pidie" },
    ],
    gallery: [
      {
        src: "/Portfolio/ITPortfolio/Sipidie/01_home.png",
        caption: {
          en: "Home Screen — Unified search & featured Pidie news",
          id: "Beranda — Pencarian terpadu & berita utama Kabupaten Pidie",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Sipidie/02_news.png",
        caption: {
          en: "News Module — Category tabs & headline carousel",
          id: "Modul Berita — Tab kategori & sorotan berita utama",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Sipidie/03_village.png",
        caption: {
          en: "Village Directory — Search, filter & recommended villages",
          id: "Daftar Desa — Pencarian, filter & rekomendasi desa produktif",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Sipidie/04_wisata.png",
        caption: {
          en: "Tourism Directory — Featured destinations & category filters",
          id: "Daftar Wisata — Destinasi pilihan & filter kategori wisata",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Sipidie/05_produk.png",
        caption: {
          en: "Flagship Products — Local MSME & village product catalog",
          id: "Produk Unggulan Desa — Katalog produk lokal & UMKM",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Sipidie/06_bumdes.png",
        caption: {
          en: "BUMDes & Business Units — Categorized local enterprises",
          id: "BUMDes & Unit Usaha — Daftar unit usaha desa per kategori",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Sipidie/07_profil_pidie.png",
        caption: {
          en: "Government Profile — Leadership, vision & strategic mission of Pidie Regency",
          id: "Profil Pemerintah — Pimpinan daerah, visi & misi strategis Kabupaten Pidie",
        },
      },
    ],
  },
  {
    slug: "zellopos-sistem-pos-umkm",
    title: {
      en: "ZelloPOS – Offline-First MSME POS System",
      id: "ZelloPOS – Sistem POS Offline-First UMKM",
    },
    subtitle: {
      en: "Offline-first POS for MSMEs on Google Play Store, Web, and Desktop.",
      id: "Sistem POS offline-first untuk UMKM di Google Play Store, Web, dan Desktop.",
    },
    discipline: "it",
    year: 2026,
    period: { en: "April 2026", id: "April 2026" },
    client: "Google Play Store, Web & Desktop",
    role: { en: "Full-Stack & Mobile Developer", id: "Full-Stack & Mobile Developer" },
    status: "In Production",
    featured: true,
    coverImage: "/Portfolio/ZelloPOS.webp",
    tags: ["Rust", "Tauri", "React", "SQLite", "Supabase"],
    techStack: ["Rust", "Tauri", "React", "SQLite", "Supabase"],
    liveUrl: "https://zellopos.parzello.my.id/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.parzello.pos_mobile",
    overview: {
      en: "Offline-first Point of Sale (POS) system designed for MSMEs using local SQLite storage and Supabase cloud synchronization so transactions stay uninterrupted during unstable connectivity. Available on Google Play Store, Web, and Desktop.",
      id: "Sistem Point of Sale (POS) offline-first untuk UMKM dengan penyimpanan lokal SQLite dan sinkronisasi cloud Supabase untuk menjaga transaksi tetap berjalan saat jaringan tidak stabil. Tersedia di Google Play Store, Web, dan Desktop.",
    },
    challenge: {
      en: "Small businesses needed an affordable cashier app that keeps working reliably without internet and stays synchronized across mobile, web, and desktop devices.",
      id: "Pelaku UMKM membutuhkan aplikasi kasir yang tetap berjalan lancar saat jaringan tidak stabil dan tersinkronisasi lintas perangkat mobile, web, serta desktop.",
    },
    solution: {
      en: "Architected an offline-first Rust/Tauri + React app with local SQLite persistence and Supabase cloud sync for inventory tracking and transaction logging.",
      id: "Merancang arsitektur offline-first berbasis Rust/Tauri + React dengan penyimpanan lokal SQLite dan sinkronisasi cloud Supabase untuk manajemen inventaris dan pencatatan transaksi.",
    },
    architecture: {
      en: "Rust & Tauri shell with React UI, local SQLite offline store, and Supabase Postgres cloud synchronization with row-level security.",
      id: "Rust & Tauri dengan antarmuka React, penyimpanan offline lokal SQLite, dan sinkronisasi cloud Supabase Postgres dengan row-level security.",
    },
    metrics: [
      { label: { en: "Platform", id: "Platform" }, value: "Play Store, Web & Desktop" },
      { label: { en: "Sync Mode", id: "Mode Sinkron" }, value: "Offline-First" },
      { label: { en: "Target", id: "Target" }, value: "UMKM / F&B" },
    ],
    gallery: [
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Google Play Store - ZelloPOS.webp",
        caption: {
          en: "ZelloPOS on Google Play Store",
          id: "Halaman ZelloPOS di Google Play Store",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Login.webp",
        caption: { en: "Login Screen", id: "Halaman Login" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Register.webp",
        caption: { en: "Register Screen", id: "Halaman Registrasi" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Pilih Toko.webp",
        caption: { en: "Select Store", id: "Pilih Toko" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Daftar Toko.webp",
        caption: { en: "Store Registration", id: "Daftar Toko" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Dashboard Owner.webp",
        caption: { en: "Owner Dashboard", id: "Dasbor Owner" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Katalog Produk - Owner.webp",
        caption: { en: "Product Catalog (Owner)", id: "Katalog Produk (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Tambah Produk - Owner.webp",
        caption: { en: "Add Product (Owner)", id: "Tambah Produk (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Kelola Kategori - Owner.webp",
        caption: { en: "Manage Categories (Owner)", id: "Kelola Kategori (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Pembayaran - Owner.webp",
        caption: { en: "Checkout & Payment (Owner)", id: "Pembayaran (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Struk - Owner.webp",
        caption: { en: "Digital Receipt (Owner)", id: "Struk Digital (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Riwayat - Owner.webp",
        caption: { en: "Transaction History (Owner)", id: "Riwayat Transaksi (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Laporan - Owner.webp",
        caption: { en: "Analytics Report (Owner)", id: "Laporan Analitik (Owner)" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Pengaturan - Owner.webp",
        caption: { en: "Owner Settings", id: "Pengaturan Owner" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Dahboard - Pelanggan.webp",
        caption: { en: "Customer Dashboard", id: "Dasbor Pelanggan" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Riwayat - Pelanggan.webp",
        caption: { en: "Customer Order History", id: "Riwayat Pelanggan" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Pengaturan - Pelanggan.webp",
        caption: { en: "Customer Settings", id: "Pengaturan Pelanggan" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Screenshot_20260611-030203.webp",
        caption: { en: "Mobile App Preview 1", id: "Pratinjau Aplikasi 1" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Screenshot_20260611-030210.webp",
        caption: { en: "Mobile App Preview 2", id: "Pratinjau Aplikasi 2" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Screenshot_20260611-030214.webp",
        caption: { en: "Mobile App Preview 3", id: "Pratinjau Aplikasi 3" },
      },
      {
        src: "/Portfolio/ITPortfolio/ZelloPOS/Screenshot/Screenshot_20260611-030218.webp",
        caption: { en: "Mobile App Preview 4", id: "Pratinjau Aplikasi 4" },
      },
    ],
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
    year: 2026,
    period: { en: "May 2026", id: "Mei 2026" },
    client: "PT Semadam",
    role: { en: "Full-Stack Web Developer", id: "Full-Stack Web Developer" },
    status: "Completed",
    featured: true,
    coverImage: "/Portfolio/erpptsemadam.webp",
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
    slug: "parzello-website",
    title: {
      en: "Parzello Digital Agency Website",
      id: "Parzello Website",
    },
    subtitle: {
      en: "Official web presence for Parzello digital agency with clean modern UI.",
      id: "Situs web resmi untuk agensi digital Parzello dengan desain UI modern dan bersih.",
    },
    discipline: "it",
    year: 2025,
    client: "Parzello Agency",
    role: { en: "UI/UX & Frontend Developer", id: "UI/UX & Frontend Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/ParzelloWebNew.webp",
    tags: ["Next.js", "Tailwind CSS", "UI/UX", "Web"],
    techStack: ["Next.js", "React", "Tailwind CSS", "Figma"],
    liveUrl: "https://www.parzello.my.id/",
    repoUrl: "https://github.com/TissuGalon",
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
    architecture: {
      en: "Next.js App Router static/hybrid web build styled with Tailwind CSS.",
      id: "Aplikasi web Next.js App Router dengan styling Tailwind CSS.",
    },
    galleryLayout: "grid",
    gallery: [
      {
        src: "/Portfolio/ITPortfolio/ParzelloWebsite/01_home.webp",
        caption: {
          en: "Home Page — Hero section, key metrics & tools overview",
          id: "Beranda — Hero section, metrik utama & daftar teknologi",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/ParzelloWebsite/02_apps.webp",
        caption: {
          en: "Apps Page — Published products (ZelloPOS & Ticzy)",
          id: "Halaman Apps — Produk & aplikasi rilis (ZelloPOS & Ticzy)",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/ParzelloWebsite/03_work.webp",
        caption: {
          en: "Projects Page — Software engineering & agency case studies",
          id: "Halaman Proyek — Portofolio pengembangan perangkat lunak",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/ParzelloWebsite/04_about.webp",
        caption: {
          en: "About Page — Background, philosophy & studio identity",
          id: "Halaman Tentang — Latar belakang, filosofi & identitas studio",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/ParzelloWebsite/05_blog.webp",
        caption: {
          en: "Blog Page — Technical articles & engineering journal",
          id: "Halaman Blog — Artikel teknologi & jurnal rekayasa",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/ParzelloWebsite/06_gallery.webp",
        caption: {
          en: "Gallery Page — Visual collection of products & projects",
          id: "Halaman Galeri — Koleksi visual produk & proyek",
        },
      },
    ],
  },
  {
    slug: "ticzy-money-tracker-app",
    title: {
      en: "Ticzy: Finance – Multi-Book Money Tracker",
      id: "Ticzy: Keuangan – Catat Keuangan Multi-Buku",
    },
    subtitle: {
      en: "Personal finance assistant with multi-book support, smart offline mode, cloud sync, financial recaps, and flexible import/export.",
      id: "Asisten keuangan pribadi dengan fitur multi-buku, mode offline cerdas, sinkronisasi cloud otomatis, rekap keuangan, dan ekspor/impor data.",
    },
    discipline: "it",
    year: 2026,
    period: { en: "July 2026", id: "Juli 2026" },
    client: "Google Play Store, Web & Desktop",
    role: { en: "Full-Stack & Mobile Developer", id: "Full-Stack & Mobile Developer" },
    status: "In Production",
    featured: true,
    coverImage: "/Portfolio/ticzy.webp",
    tags: ["Rust", "Tauri", "React", "SQLite", "Supabase"],
    techStack: ["Rust", "Tauri", "React", "SQLite", "Supabase"],
    liveUrl: "https://ticzy.parzello.my.id/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.parzello.ticzy.finance",
    videoUrl: "https://www.youtube.com/embed/K-n9Jpz7eiY",
    overview: {
      en: "Ticzy: Finance is a modern personal finance assistant built for students, freelancers, households, and small business owners. It combines a clean, user-friendly interface (with Dark Mode) with multi-book tracking (Personal Wallet, Business/MSME Cash, Vacation Savings, Household Budget), real-time balance summaries, category breakdowns, Google login, and flexible data import/export.",
      id: "Ticzy: Keuangan adalah asisten keuangan pribadi modern untuk mahasiswa, freelancer, ibu rumah tangga, hingga pemilik usaha kecil. Menggabungkan antarmuka bersih dan nyaman (termasuk Mode Gelap) dengan fitur Multi-Buku (Dompet Pribadi, Kas Bisnis/UMKM, Tabungan Liburan, Anggaran Rumah Tangga), ringkasan saldo real-time, rincian kategori, login akun Google, serta impor/ekspor data fleksibel.",
    },
    challenge: {
      en: "Many users avoid tracking expenses because traditional finance apps feel complicated, mix personal and business funds together, or stop working reliably without internet connectivity.",
      id: "Banyak pengguna malas mencatat pengeluaran karena aplikasi keuangan terasa rumit, mencampur dana pribadi dengan kas bisnis, atau tidak bisa digunakan dengan lancar saat koneksi internet terputus.",
    },
    solution: {
      en: "Built an offline-first app using local SQLite storage with automatic Supabase cloud synchronization, separate multi-book ledgers, fast transaction entry/editing, period & category filters, shareable summary cards, and flexible JSON/CSV/Excel backup & restore.",
      id: "Merancang aplikasi offline-first dengan penyimpanan lokal SQLite dan sinkronisasi cloud Supabase otomatis, pemisahan multi-buku, pencatatan/edit transaksi cepat, filter periode & kategori, kartu ringkasan yang dapat dibagikan, serta cadangan & impor data fleksibel.",
    },
    architecture: {
      en: "Cross-platform Rust & Tauri shell with React UI, local SQLite offline-first store, Google Auth, and real-time Supabase cloud synchronization.",
      id: "Rust & Tauri lintas platform dengan antarmuka React, penyimpanan lokal offline-first SQLite, autentikasi Google, dan sinkronisasi cloud Supabase real-time.",
    },
    metrics: [
      { label: { en: "Platform", id: "Platform" }, value: "Play Store, Web & Desktop" },
      { label: { en: "Sync Mode", id: "Mode Sinkron" }, value: "Offline + Cloud" },
      { label: { en: "Feature", id: "Fitur Utama" }, value: "Multi-Buku" },
    ],
    galleryLayout: "carousel",
    gallery: [
      {
        src: "/Portfolio/ITPortfolio/Ticzy/01_onboarding.png",
        caption: {
          en: "Onboarding — Quick intro to income & expense tracking",
          id: "Onboarding — Pengenalan fitur pencatatan pemasukan & pengeluaran",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/02_beranda.png",
        caption: {
          en: "Home Screen — Total balance, period filter & synced transactions",
          id: "Beranda — Total saldo, filter periode & riwayat transaksi tersinkron",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/03_kategori.png",
        caption: {
          en: "Categories — Breakdown of income & spending by category",
          id: "Kategori — Ringkasan pemasukan & pengeluaran per kategori",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/04_recap.png",
        caption: {
          en: "Financial Recap — Daily cashflow chart & top categories",
          id: "Rekap Keuangan — Grafik arus kas harian & kategori teratas",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/05_tambah_transaksi.png",
        caption: {
          en: "Add Transaction — Fast modal for income or expense entry",
          id: "Tambah Transaksi — Form cepat pencatatan pemasukan & pengeluaran",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/06_profil.png",
        caption: {
          en: "Profile — Book management, cloud sync & JSON import/export",
          id: "Profil — Kelola buku, sinkronisasi cloud & import/export JSON",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/07_kelola_buku.png",
        caption: {
          en: "Manage Books — Multi-book tracking (Personal, Business, Goals)",
          id: "Kelola Buku — Dukungan multi-buku (Pribadi, Bisnis, Target)",
        },
      },
      {
        src: "/Portfolio/ITPortfolio/Ticzy/08_bagikan_ringkasan.png",
        caption: {
          en: "Share Summary — Customizable summary card generator",
          id: "Bagikan Ringkasan — Generator kartu ringkasan keuangan yang dapat dikustomisasi",
        },
      },
    ],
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
    featured: false,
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
      en: "Academic consultation mobile app for students and lecturers at PNL.",
      id: "Aplikasi konsultasi akademik untuk mahasiswa dan dosen di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "it",
    year: 2024,
    client: "Politeknik Negeri Lhokseumawe",
    role: { en: "UI/UX & Mobile Developer", id: "UI/UX & Mobile Developer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/ekonsul.webp",
    tags: ["Flutter", "Firebase", "Mobile", "Education"],
    techStack: ["Flutter", "Dart", "Firebase", "Figma"],
    repoUrl: "https://github.com/TissuGalon",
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
    architecture: {
      en: "Flutter mobile application backed by Firebase Auth and Cloud Firestore.",
      id: "Aplikasi mobile Flutter dengan backend Firebase Auth dan Cloud Firestore.",
    },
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
    discipline: "it",
    year: 2023,
    client: "Mobile App Project",
    role: { en: "Flutter & UI Designer", id: "Flutter & UI Designer" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/sipaling.webp",
    tags: ["Flutter", "Dart", "Mobile", "UI/UX"],
    techStack: ["Flutter", "Dart", "Figma"],
    repoUrl: "https://github.com/TissuGalon",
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
    architecture: {
      en: "Flutter multi-screen mobile architecture with modular custom widgets.",
      id: "Arsitektur mobile multi-layar Flutter dengan widget kustom modular.",
    },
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
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.parzello.pos_mobile",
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
    slug: "sempro-ti-2022-pnl-2026",
    title: {
      en: "Sempro TI 2022 — Politeknik Negeri Lhokseumawe",
      id: "Poster & Spanduk Sempro TI 2022 — PNL",
    },
    subtitle: {
      en: "Participant poster and event banner design for Sempro TI 2022 at Politeknik Negeri Lhokseumawe.",
      id: "Desain poster peserta dan spanduk acara Sempro TI 2022 di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "design",
    year: 2026,
    period: { en: "March 2026", id: "Maret 2026" },
    client: "Politeknik Negeri Lhokseumawe",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    status: "Completed",
    featured: false,
    coverImage:
      "/Portfolio/DesignPortfolio/Poster Peserta Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026.webp",
    tags: ["Poster", "Spanduk", "Event Branding", "Photoshop"],
    deliverables: ["Poster Peserta Sempro TI 2022", "Spanduk Sempro TI 2022"],
    palette: ["#18181B", "#F4F4F5", "#0EA5E9", "#EAB308"],
    overview: {
      en: "Visual publication suite including participant poster and banner for Sempro TI 2022 at Politeknik Negeri Lhokseumawe.",
      id: "Materi publikasi visual berupa poster peserta dan spanduk untuk kegiatan Sempro TI 2022 di Politeknik Negeri Lhokseumawe.",
    },
    challenge: {
      en: "Presenting academic seminar details clearly across both vertical social posters and wide physical banners.",
      id: "Menyajikan informasi seminar akademik secara jelas baik pada format poster vertikal maupun spanduk lebar.",
    },
    solution: {
      en: "Created a cohesive typographic layout and print-ready banner assets with consistent institutional branding.",
      id: "Menyusun tata letak tipografi yang rapi dan aset spanduk siap cetak dengan identitas visual yang konsisten.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Poster Peserta Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026.webp",
        caption: {
          en: "Poster Peserta Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026",
          id: "Poster Peserta Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Spanduk Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026.webp",
        caption: {
          en: "Spanduk Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026",
          id: "Spanduk Sempro TI 2022 - Politeknik Negeri Lhokseumawe - 2026",
        },
      },
    ],
  },
  {
    slug: "instagram-feed-parzello",
    title: {
      en: "Instagram Feed Parzello",
      id: "Instagram Feed Parzello",
    },
    subtitle: {
      en: "Multi-slide carousel and social media feed visual system for Parzello.",
      id: "Sistem desain carousel multi-halaman dan feed Instagram untuk Parzello.",
    },
    discipline: "design",
    year: 2025,
    client: "Parzello Agency",
    role: { en: "Visual & Social Media Designer", id: "Desainer Visual & Media Sosial" },
    status: "Completed",
    featured: true,
    coverImage: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 1.webp",
    tags: ["Instagram Feed", "Carousel", "Branding", "Figma"],
    deliverables: ["Page 1–7 Carousel Slides", "End Page CTA", "Social Feed Layout"],
    palette: ["#09090B", "#FAFAFA", "#6366F1", "#14B8A6"],
    overview: {
      en: "8-slide Instagram carousel and feed series (Page 1 through Page 7 + End Page) designed for Parzello digital agency.",
      id: "Seri carousel Instagram 8 halaman (Page 1 hingga Page 7 + End Page) yang dirancang untuk agensi digital Parzello.",
    },
    challenge: {
      en: "Keeping multi-slide educational and promotional copy scannable on mobile screens.",
      id: "Menjaga agar konten edukasi dan promosi multi-slide tetap nyaman dibaca di layar ponsel.",
    },
    solution: {
      en: "Built a clean grid rhythm with bold headlines, consistent margins, and a dedicated closing CTA slide.",
      id: "Membangun ritme grid yang bersih dengan judul tegas, margin konsisten, dan slide penutup CTA khusus.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 1.webp",
        caption: { en: "Instagram Feed Parzello — Page 1", id: "Instagram Feed Parzello — Page 1" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 2.webp",
        caption: { en: "Instagram Feed Parzello — Page 2", id: "Instagram Feed Parzello — Page 2" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 3.webp",
        caption: { en: "Instagram Feed Parzello — Page 3", id: "Instagram Feed Parzello — Page 3" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 4.webp",
        caption: { en: "Instagram Feed Parzello — Page 4", id: "Instagram Feed Parzello — Page 4" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 5.webp",
        caption: { en: "Instagram Feed Parzello — Page 5", id: "Instagram Feed Parzello — Page 5" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 6.webp",
        caption: { en: "Instagram Feed Parzello — Page 6", id: "Instagram Feed Parzello — Page 6" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/Page 7.webp",
        caption: { en: "Instagram Feed Parzello — Page 7", id: "Instagram Feed Parzello — Page 7" },
      },
      {
        src: "/Portfolio/DesignPortfolio/Instagram Feed Parzello/End Page.webp",
        caption: { en: "Instagram Feed Parzello — End Page", id: "Instagram Feed Parzello — End Page" },
      },
    ],
  },
  {
    slug: "pei-ukm-policy-2025",
    title: {
      en: "PEI — UKM POLICY 2025 Event Kit",
      id: "Desain Event PEI — UKM POLICY 2025",
    },
    subtitle: {
      en: "Event banner, wallpaper, committee badge, and participant badge for PEI 2025.",
      id: "Spanduk, wallpaper, badge panitia, dan badge peserta untuk kegiatan PEI UKM POLICY 2025.",
    },
    discipline: "design",
    year: 2025,
    client: "UKM POLICY — PNL",
    role: { en: "Visual & Event Designer", id: "Desainer Visual & Acara" },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/DesignPortfolio/Spanduk - PEI - UKM POLICY 2025.webp",
    tags: ["Spanduk", "Badge", "Wallpaper", "UKM POLICY"],
    deliverables: [
      "Spanduk PEI 2025",
      "Wallpaper PEI 2025",
      "Badge Panitia PEI 2025",
      "Badge Peserta PEI 2025",
    ],
    palette: ["#18181B", "#22C55E", "#F4F4F5", "#0EA5E9"],
    overview: {
      en: "Complete visual identity package for PEI (Pekan Edukasi & Inovasi / UKM POLICY 2025), covering banner, desktop wallpaper, committee ID badge, and participant ID badge.",
      id: "Paket identitas visual lengkap untuk acara PEI UKM POLICY 2025, mencakup spanduk, wallpaper, badge panitia, dan badge peserta.",
    },
    challenge: {
      en: "Unifying physical print collateral (banners & ID cards) with digital screen wallpapers.",
      id: "Menyatukan identitas visual antara media cetak (spanduk & kartu panitia/peserta) dengan media layar digital.",
    },
    solution: {
      en: "Designed a shared graphic motif and color system adapted cleanly across print and digital aspect ratios.",
      id: "Merancang motif grafis dan sistem warna terpadu yang diadaptasi rapi ke berbagai rasio cetak dan digital.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Spanduk - PEI - UKM POLICY 2025.webp",
        caption: {
          en: "Spanduk - PEI - UKM POLICY 2025",
          id: "Spanduk - PEI - UKM POLICY 2025",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Wallpaper - PEI - UKM POLICY 2025.webp",
        caption: {
          en: "Wallpaper - PEI - UKM POLICY 2025",
          id: "Wallpaper - PEI - UKM POLICY 2025",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Badge Panitia - PEI - UKM POLICY 2025.webp",
        caption: {
          en: "Badge Panitia - PEI - UKM POLICY 2025",
          id: "Badge Panitia - PEI - UKM POLICY 2025",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Badge Peserta - PEI - UKM POLICY 2025.webp",
        caption: {
          en: "Badge Peserta - PEI - UKM POLICY 2025",
          id: "Badge Peserta - PEI - UKM POLICY 2025",
        },
      },
    ],
  },
  {
    slug: "festival-technology-policy-ii-2024",
    title: {
      en: "Backdrop & Banner Festival Technology Policy II — UKM POLICY 2024",
      id: "Backdrop & Spanduk Festival Technology Policy II — UKM POLICY 2024",
    },
    subtitle: {
      en: "Stage backdrop and event banner for Festival Technology Policy II (CyberShield) 2024.",
      id: "Desain backdrop panggung dan spanduk acara Festival Technology Policy II (CyberShield) — UKM POLICY 2024.",
    },
    discipline: "design",
    year: 2024,
    client: "UKM POLICY — PNL",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    status: "Completed",
    featured: false,
    coverImage:
      "/Portfolio/DesignPortfolio/Backdrop Festival Technology Policy II - UKM POLICY 2024.webp",
    tags: ["Backdrop", "Spanduk", "Event Branding", "UKM POLICY"],
    deliverables: [
      "Backdrop Festival Technology Policy II (2024)",
      "Spanduk Festival Technology Policy II (2024)",
    ],
    palette: ["#0B1A96", "#F8FAFC", "#FF4E00", "#18181B"],
    overview: {
      en: "Stage backdrop and event banner designs for Festival Technology Policy 2nd (II) 2024 organized by UKM POLICY with the theme 'CyberShield: Edukasi, Solusi dan Cloud pada Serangan Ransomware'.",
      id: "Desain backdrop panggung dan spanduk acara untuk Festival Technology Policy 2nd (II) 2024 yang diselenggarakan oleh UKM POLICY dengan tema 'CyberShield: Edukasi, Solusi dan Cloud pada Serangan Ransomware'.",
    },
    challenge: {
      en: "Adapting a cohesive tech-festival visual identity across both a stage backdrop and a wide-format event banner while keeping partner/sponsor logos and theme details legible.",
      id: "Menyelaraskan identitas visual festival teknologi yang kohesif pada media backdrop panggung dan spanduk format lebar sambil menjaga keterbacaan tema acara serta logo sponsor dan media partner.",
    },
    solution: {
      en: "Combined bold split-tone blue and white typography, topographic line patterns, 3D iridescent accents, and structured sponsor and social metadata blocks tailored to each format.",
      id: "Memadukan tipografi tegas bernuansa biru-putih, pola garis topografi, aksen 3D iridescent, serta blok informasi sponsor dan media sosial yang disesuaikan untuk masing-masing format.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Backdrop Festival Technology Policy II - UKM POLICY 2024.webp",
        caption: {
          en: "Backdrop Festival Technology Policy II - UKM POLICY 2024",
          id: "Backdrop Festival Technology Policy II - UKM POLICY 2024",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Spanduk Festival Technology Policy II - UKM POLICY 2024.webp",
        caption: {
          en: "Spanduk Festival Technology Policy II - UKM POLICY 2024",
          id: "Spanduk Festival Technology Policy II - UKM POLICY 2024",
        },
      },
    ],
  },
  {
    slug: "badge-panitia-or-ukm-policy-2024",
    title: {
      en: "Committee Badge Open Recruitment — UKM POLICY 2024",
      id: "Badge Panitia Open Recruitment — UKM POLICY 2024",
    },
    subtitle: {
      en: "Committee ID badge design for Open Recruitment (OR) UKM POLICY 2024.",
      id: "Desain badge panitia untuk kegiatan Open Recruitment (OR) UKM POLICY 2024.",
    },
    discipline: "design",
    year: 2024,
    client: "UKM POLICY — PNL",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    status: "Completed",
    featured: false,
    coverImage:
      "/Portfolio/DesignPortfolio/Badge Panitia - OR - UKM POLICY 2024.webp",
    tags: ["Badge", "Event Branding", "UKM POLICY"],
    deliverables: ["Badge Panitia Open Recruitment UKM POLICY 2024"],
    palette: ["#09090B", "#14B8A6", "#F4F4F5", "#6366F1"],
    overview: {
      en: "Committee ID badge design created for the Open Recruitment (OR) agenda of UKM POLICY in 2024.",
      id: "Desain kartu identitas (badge) panitia untuk agenda Open Recruitment (OR) UKM POLICY tahun 2024.",
    },
    challenge: {
      en: "Designing a compact committee badge that remains clear and legible at lanyard print size while clearly identifying committee roles.",
      id: "Merancang badge panitia berukuran ringkas agar tetap jelas terbaca saat dicetak dan memudahkan identifikasi panitia di lapangan.",
    },
    solution: {
      en: "Applied clean typographic hierarchy, distinct role labeling, and consistent UKM POLICY visual identity elements.",
      id: "Menerapkan hierarki tipografi yang rapi, penandaan peran yang jelas, serta elemen identitas visual UKM POLICY yang konsisten.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Badge Panitia - OR - UKM POLICY 2024.webp",
        caption: {
          en: "Badge Panitia - OR - UKM POLICY 2024",
          id: "Badge Panitia - OR - UKM POLICY 2024",
        },
      },
    ],
  },
  {
    slug: "poster-festival-technology-policy-2023",
    title: {
      en: "Poster Festival Technology Policy — UKM POLICY 2023",
      id: "Poster Festival Technology Policy — UKM POLICY 2023",
    },
    subtitle: {
      en: "Official event poster for Festival Technology Policy 2023.",
      id: "Poster resmi acara Festival Technology Policy UKM POLICY 2023.",
    },
    discipline: "design",
    year: 2023,
    client: "UKM POLICY — PNL",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    status: "Completed",
    featured: false,
    coverImage:
      "/Portfolio/DesignPortfolio/Poster Festival Technology Policy - UKM POLICY 2023.webp",
    tags: ["Poster", "Event", "UKM POLICY"],
    deliverables: ["Poster Festival Technology Policy (2023)"],
    palette: ["#18181B", "#10B981", "#F4F4F5"],
    overview: {
      en: "Official event poster for Festival Technology Policy organized by UKM POLICY in 2023.",
      id: "Poster resmi kegiatan Festival Technology Policy yang diselenggarakan oleh UKM POLICY pada tahun 2023.",
    },
    challenge: {
      en: "Communicating multiple festival tracks in a single social-ready poster.",
      id: "Menyampaikan rangkaian acara festival dalam satu poster yang ringkas untuk media sosial.",
    },
    solution: {
      en: "Structured visual hierarchy separating headline branding, event date, and registration callouts.",
      id: "Menyusun hierarki visual yang memisahkan judul utama, tanggal acara, dan informasi pendaftaran.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Poster Festival Technology Policy - UKM POLICY 2023.webp",
        caption: {
          en: "Poster Festival Technology Policy - UKM POLICY 2023",
          id: "Poster Festival Technology Policy - UKM POLICY 2023",
        },
      },
    ],
  },
  {
    slug: "cyber-day-ukm-policy-2023",
    title: {
      en: "Cyber Day — UKM POLICY 2023",
      id: "Poster & Spanduk Cyber Day — UKM POLICY 2023",
    },
    subtitle: {
      en: "Poster and banner design for Cyber Day 2023 by UKM POLICY.",
      id: "Desain poster dan spanduk untuk acara Cyber Day UKM POLICY 2023.",
    },
    discipline: "design",
    year: 2023,
    client: "UKM POLICY — PNL",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    status: "Completed",
    featured: false,
    coverImage:
      "/Portfolio/DesignPortfolio/Poster Cyber Day - UKM POLICY 2023.webp",
    tags: ["Poster", "Spanduk", "Cyber Day", "UKM POLICY"],
    deliverables: ["Poster Cyber Day 2023", "Spanduk Cyber Day 2023"],
    palette: ["#09090B", "#0EA5E9", "#22C55E", "#F4F4F5"],
    overview: {
      en: "Event branding collateral including promotional poster and venue banner for Cyber Day 2023 at UKM POLICY.",
      id: "Materi branding acara meliputi poster promosi dan spanduk lokasi untuk kegiatan Cyber Day 2023 di UKM POLICY.",
    },
    challenge: {
      en: "Establishing a cybersecurity-themed visual identity suited for both digital announcements and print banners.",
      id: "Membangun identitas visual bertema keamanan siber yang cocok untuk pengumuman digital maupun spanduk cetak.",
    },
    solution: {
      en: "Crafted dark-toned tech visuals with sharp accent highlights across poster and banner formats.",
      id: "Merancang visual teknologi bernuansa gelap dengan aksen kontras yang tajam pada format poster dan spanduk.",
    },
    gallery: [
      {
        src: "/Portfolio/DesignPortfolio/Poster Cyber Day - UKM POLICY 2023.webp",
        caption: {
          en: "Poster Cyber Day - UKM POLICY 2023",
          id: "Poster Cyber Day - UKM POLICY 2023",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Spanduk Cyber Day - UKM POLICY 2023.webp",
        caption: {
          en: "Spanduk Cyber Day - UKM POLICY 2023",
          id: "Spanduk Cyber Day - UKM POLICY 2023",
        },
      },
    ],
  },
  {
    slug: "fotografi-wisuda-dinda-fitria-indriana",
    title: {
      en: "Graduation Photography — Dinda Fitria Indriana",
      id: "Fotografi Wisuda — Dinda Fitria Indriana",
    },
    subtitle: {
      en: "Editorial graduation portrait series and curated 9-slide visual story.",
      id: "Seri potret wisuda editorial dan kurasi 9 slide cerita visual.",
    },
    discipline: "photography",
    year: 2026,
    period: { en: "November 3, 2026", id: "3 November 2026" },
    client: "Dinda Fitria Indriana",
    role: { en: "Photographer & Retoucher", id: "Fotografer & Retoucher" },
    status: "Completed",
    featured: true,
    coverImage:
      "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 1.webp",
    tags: ["Graduation", "Portrait", "Canon EOS 250D", "Lightroom Web"],
    location: "Lhokseumawe, Aceh",
    exif: {
      camera: "Canon EOS 250D",
      lens: "50.0 mm",
      focalLength: "50.0 mm",
      aperture: "f/2.8",
      shutterSpeed: "1/160 sec",
      iso: "800",
    },
    overview: {
      en: "A 9-frame graduation photography series capturing candid expressions, academic regalia details, and warm natural lighting.",
      id: "Seri fotografi wisuda berisi 9 bingkai yang menangkap ekspresi natural, detail toga akademik, dan pencahayaan alami yang hangat.",
    },
    challenge: {
      en: "Managing outdoor midday contrast and crowded campus spots during graduation day.",
      id: "Mengelola kontras cahaya luar ruangan di siang hari serta keramaian lokasi kampus saat hari wisuda.",
    },
    solution: {
      en: "Used open-shade framing, shallow depth of field for clean subject separation, and consistent warm color grading.",
      id: "Memanfaatkan pencahayaan teduh alami, depth of field dangkal untuk pemisahan subjek, dan color grading hangat yang konsisten.",
    },
    gallery: [
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 1.webp",
        caption: { en: "Slide 1", id: "Slide 1" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 2.webp",
        caption: { en: "Slide 2", id: "Slide 2" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 3.webp",
        caption: { en: "Slide 3", id: "Slide 3" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 4.webp",
        caption: { en: "Slide 4", id: "Slide 4" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 5.webp",
        caption: { en: "Slide 5", id: "Slide 5" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 6.webp",
        caption: { en: "Slide 6", id: "Slide 6" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 7.webp",
        caption: { en: "Slide 7", id: "Slide 7" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 8.webp",
        caption: { en: "Slide 8", id: "Slide 8" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaDindaFitriaIndriana/Slide 9.webp",
        caption: { en: "Slide 9", id: "Slide 9" },
      },
    ],
  },
  {
    slug: "fotografi-wisuda-muhammad-kholis",
    title: {
      en: "Graduation Photography — Muhammad Kholis",
      id: "Fotografi Wisuda — Muhammad Kholis",
    },
    subtitle: {
      en: "9-slide graduation portrait carousel at Politeknik Negeri Lhokseumawe.",
      id: "Seri potret wisuda 9 slide di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "photography",
    year: 2026,
    period: { en: "November 3, 2026", id: "3 November 2026" },
    client: "Muhammad Kholis",
    role: { en: "Photographer & Visual Editor", id: "Fotografer & Editor Visual" },
    status: "Completed",
    featured: false,
    coverImage:
      "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis.webp",
    tags: ["Graduation", "Portrait", "Canon EOS 250D", "Lightroom Web"],
    location: "Politeknik Negeri Lhokseumawe",
    exif: {
      camera: "Canon EOS 250D",
      lens: "50.0 mm",
      focalLength: "50.0 mm",
      aperture: "f/2.8",
      shutterSpeed: "1/160 sec",
      iso: "800",
    },
    overview: {
      en: "Curated 9-slide graduation portrait carousel highlighting formal academic attire, metallic architectural backgrounds, and editorial tones.",
      id: "Kurasi 9 slide potret wisuda yang menonjolkan busana akademik formal, latar arsitektur metalik, dan tone warna editorial.",
    },
    challenge: {
      en: "Keeping skin tones natural and consistent across indoor elevator/hallway lighting and outdoor campus shots.",
      id: "Menjaga warna kulit tetap natural dan konsisten antara pencahayaan indoor dan area kampus luar ruangan.",
    },
    solution: {
      en: "Applied balanced white-balance correction and subtle contrast grading across the entire carousel set.",
      id: "Menerapkan koreksi white-balance yang seimbang serta grading kontras halus di seluruh rangkaian slide.",
    },
    gallery: [
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis.webp",
        caption: { en: "Carousel Kholis — 1", id: "Carousel Kholis — 1" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-2.webp",
        caption: { en: "Carousel Kholis — 2", id: "Carousel Kholis — 2" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-3.webp",
        caption: { en: "Carousel Kholis — 3", id: "Carousel Kholis — 3" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-4.webp",
        caption: { en: "Carousel Kholis — 4", id: "Carousel Kholis — 4" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-5.webp",
        caption: { en: "Carousel Kholis — 5", id: "Carousel Kholis — 5" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-7.webp",
        caption: { en: "Carousel Kholis — 6", id: "Carousel Kholis — 6" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-8.webp",
        caption: { en: "Carousel Kholis — 7", id: "Carousel Kholis — 7" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-9.webp",
        caption: { en: "Carousel Kholis — 8", id: "Carousel Kholis — 8" },
      },
      {
        src: "/Portfolio/FotografiPortfolio/FotografiWisudaMuhammadKholis/Carousel Kholis-10.webp",
        caption: { en: "Carousel Kholis — 9", id: "Carousel Kholis — 9" },
      },
    ],
  },
  {
    slug: "dokumentasi-festival-technology-policy-2023",
    title: {
      en: "Festival Technology POLICY 2023 Documentation | UKM POLICY",
      id: "Dokumentasi Festival Technology POLICY 2023 | UKM POLICY",
    },
    subtitle: {
      en: "Official event documentation and aftermovie for Festival Technology POLICY 2023 at Politeknik Negeri Lhokseumawe.",
      id: "Dokumentasi resmi dan aftermovie acara Festival Technology POLICY 2023 di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "editing",
    year: 2023,
    client: "UKM POLICY – Politeknik Negeri Lhokseumawe",
    role: {
      en: "Video Editor & Videographer",
      id: "Video Editor & Videografer",
    },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/dokumentasi-festival-technology-policy-2023.jpg",
    tags: ["Video Editing", "Event Documentation", "Aftermovie", "Festival Technology POLICY", "UKM POLICY"],
    duration: "02:13",
    aspectRatio: "16:9",
    videoUrl: "https://www.youtube.com/embed/B8YJIIBgWHk",
    software: ["Premiere Pro"],
    gear: ["Canon EOS 250D"],
    overview: {
      en: "Official video documentation capturing the key moments, tech competitions, seminars, and collaborative spirit of Festival Technology POLICY 2023 hosted by UKM POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Video dokumentasi resmi yang merangkum momen utama, rangkaian kompetisi teknologi, seminar, serta semangat kolaborasi dalam acara Festival Technology POLICY 2023 yang diselenggarakan oleh UKM POLICY di Politeknik Negeri Lhokseumawe.",
    },
    challenge: {
      en: "Organizing multi-session footage across varied indoor and stage lighting into a cohesive 2-minute highlight reel.",
      id: "Menyatukan rekaman dari berbagai sesi acara dengan kondisi pencahayaan panggung dan ruangan yang beragam menjadi video highlight berdurasi 2 menit yang padu.",
    },
    solution: {
      en: "Applied rhythmic pacing, smooth transitions, color matching, and balanced audio mixing to showcase the event's highlights.",
      id: "Menerapkan ritme editing yang dinamis, transisi yang halus, penyelarasan warna (color matching), serta mixing audio yang seimbang untuk menonjolkan momen terbaik acara.",
    },
  },
  {
    slug: "mubes-2023-coming-soon-ukm-policy",
    title: {
      en: "Mubes 2023 Coming Soon Video | UKM POLICY",
      id: "Mubes 2023 Coming Soon Video | UKM POLICY",
    },
    subtitle: {
      en: "Promotional teaser video for Musyawarah Besar (Mubes) 2023 of UKM POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Video teaser promosi untuk Musyawarah Besar (Mubes) 2023 UKM POLICY di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "editing",
    year: 2023,
    client: "UKM POLICY – Politeknik Negeri Lhokseumawe",
    role: {
      en: "Video Editor",
      id: "Video Editor",
    },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/mubes-2023-coming-soon-ukm-policy.jpg",
    tags: ["Video Editing", "Teaser", "Coming Soon", "Mubes 2023", "UKM POLICY"],
    duration: "00:33",
    aspectRatio: "16:9",
    videoUrl: "https://www.youtube.com/embed/Yal2ZDBpEys",
    software: ["Premiere Pro"],
    gear: ["Canon EOS 250D"],
    overview: {
      en: "A 33-second promotional teaser video produced to build anticipation for the 2023 Musyawarah Besar (Mubes) of UKM POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Video teaser promosi berdurasi 33 detik yang diproduksi untuk membangun antusiasme menjelang Musyawarah Besar (Mubes) 2023 UKM POLICY di Politeknik Negeri Lhokseumawe.",
    },
    challenge: {
      en: "Delivering a concise, high-impact announcement within 33 seconds that communicates the event's identity and urgency.",
      id: "Menyampaikan pengumuman acara secara singkat dan berdampak dalam durasi 33 detik dengan tetap mempertahankan identitas visual organisasi.",
    },
    solution: {
      en: "Combined fast-paced cuts, bold title sequencing, and dynamic audio cues to create an engaging coming-soon teaser.",
      id: "Menggabungkan potongan adegan bertempo cepat, tipografi judul yang tegas, serta penataan audio dinamis untuk menghasilkan teaser yang menarik.",
    },
  },
  {
    slug: "dokumentasi-pei-2025-ukm-policy",
    title: {
      en: "PEI 2025 Documentation | UKM POLICY",
      id: "Dokumentasi PEI 2025 | UKM POLICY",
    },
    subtitle: {
      en: "Official video documentation and aftermovie for PEI 2025 by UKM POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Dokumentasi resmi dan aftermovie kegiatan PEI 2025 oleh UKM POLICY di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "editing",
    year: 2025,
    client: "UKM POLICY – Politeknik Negeri Lhokseumawe",
    role: {
      en: "Video Editor & Videographer",
      id: "Video Editor & Videografer",
    },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/dokumentasi-pei-2025-ukm-policy.jpg",
    tags: ["Video Editing", "Event Documentation", "Aftermovie", "PEI 2025", "UKM POLICY"],
    duration: "00:59",
    aspectRatio: "16:9",
    videoUrl: "https://www.youtube.com/embed/gszbLwFKK-k",
    software: ["Premiere Pro"],
    gear: ["Canon EOS 250D"],
    overview: {
      en: "Official video documentation capturing the key moments, activities, and collaborative atmosphere of PEI 2025 organized by UKM POLICY at Politeknik Negeri Lhokseumawe.",
      id: "Video dokumentasi resmi yang merangkum momen utama, rangkaian kegiatan, serta suasana kebersamaan dalam acara PEI 2025 yang diselenggarakan oleh UKM POLICY di Politeknik Negeri Lhokseumawe.",
    },
    challenge: {
      en: "Condensing multi-moment event footage into a tight, engaging 59-second recap while maintaining smooth pacing and consistent visual tone.",
      id: "Merangkum rekaman berbagai momen acara ke dalam video rekap berdurasi 59 detik yang padat dan menarik dengan ritme serta tone visual yang konsisten.",
    },
    solution: {
      en: "Structured the edit around rhythmic beat-synced cuts, clean transitions, color balancing, and cohesive audio mixing to highlight the event's energy.",
      id: "Menyusun alur editing dengan pemotongan yang mengikuti ritme musik, transisi yang rapi, penyeimbangan warna, serta mixing audio yang padu untuk menonjolkan energi acara.",
    },
  },
  {
    slug: "dokumentasi-festival-technology-policy-ii-2024",
    title: {
      en: "Festival Technology POLICY II – 2024 Documentation",
      id: "Dokumentasi Festival Technology POLICY II - 2024",
    },
    subtitle: {
      en: "Official event documentation and aftermovie for Festival Technology POLICY II 2024 at Politeknik Negeri Lhokseumawe.",
      id: "Dokumentasi resmi dan aftermovie acara Festival Technology POLICY II 2024 di Politeknik Negeri Lhokseumawe.",
    },
    discipline: "editing",
    year: 2024,
    client: "UKM POLICY – Politeknik Negeri Lhokseumawe",
    role: {
      en: "Video Editor & Videographer",
      id: "Video Editor & Videografer",
    },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/festival-technology-policy-ii-2024.jpg",
    tags: ["Video Editing", "Event Documentation", "Aftermovie", "POLICY II", "PNL"],
    duration: "Aftermovie",
    aspectRatio: "16:9",
    videoUrl: "https://www.youtube.com/embed/-FnK6Ccs7TQ",
    software: ["CapCut"],
    gear: ["Canon EOS 250D"],
    overview: {
      en: "Official video documentation capturing the energy, tech competitions, seminars, and collaborative moments of Festival Technology POLICY II (2024) hosted at Politeknik Negeri Lhokseumawe.",
      id: "Video dokumentasi resmi yang merangkum kemeriahan, rangkaian kompetisi teknologi, seminar, serta momen kolaborasi dalam acara Festival Technology POLICY II (2024) di Politeknik Negeri Lhokseumawe.",
    },
    challenge: {
      en: "Consolidating multi-session event footage from various indoor and stage lighting conditions into a cohesive, engaging narrative.",
      id: "Menggabungkan rekaman dari berbagai sesi acara dengan kondisi pencahayaan panggung dan ruangan yang beragam menjadi satu alur cerita yang padu dan menarik.",
    },
    solution: {
      en: "Applied rhythmic pacing, clean transitions, color matching, and audio mixing to highlight key event milestones and participant enthusiasm.",
      id: "Menerapkan ritme editing yang dinamis, transisi yang rapi, penyelarasan warna (color matching), serta mixing audio untuk menonjolkan momen puncak acara.",
    },
  },
  {
    slug: "a-moment-in-the-deep",
    title: {
      en: "A Moment in the Deep",
      id: "A Moment in the Deep",
    },
    subtitle: {
      en: "Atmospheric short cinematic video edit shot on mobile and finished in Premiere Pro.",
      id: "Video pendek sinematik bernuansa atmosferik yang direkam menggunakan ponsel dan disunting di Premiere Pro.",
    },
    discipline: "editing",
    year: 2026,
    period: { en: "November 21, 2026", id: "21 November 2026" },
    client: "Personal Project",
    role: {
      en: "Video Editor & Videographer",
      id: "Video Editor & Videografer",
    },
    status: "Completed",
    featured: false,
    coverImage: "/Portfolio/a-moment-in-the-deep.jpg",
    tags: ["Video Editing", "Cinematic", "Mobile Filmmaking", "Color Grading"],
    duration: "Short Film / Reel",
    aspectRatio: "16:9",
    videoUrl: "https://www.youtube.com/embed/fWlrIU3ldKo",
    software: ["Premiere Pro"],
    gear: ["Poco X3 Pro"],
    overview: {
      en: "\"A Moment in the Deep\" is an atmospheric visual edit exploring moody pacing, deep-toned color grading, and immersive sound design, proving that compelling storytelling can be captured on a smartphone.",
      id: "\"A Moment in the Deep\" adalah karya video editing bernuansa atmosferik yang mengeksplorasi ritme tenang, color grading bernuansa dalam, dan tata suara imersif dengan rekaman kamera ponsel.",
    },
    challenge: {
      en: "Maximizing dynamic range and maintaining clean visual texture from smartphone footage under low-light or high-contrast scenes.",
      id: "Memaksimalkan dynamic range dan menjaga tekstur gambar tetap bersih dari rekaman kamera ponsel pada kondisi cahaya minim atau kontras tinggi.",
    },
    solution: {
      en: "Used careful exposure control during shooting followed by Lumetri color grading, subtle grain balancing, and sound layering in Premiere Pro.",
      id: "Mengontrol eksposur secara cermat saat pengambilan gambar, lalu menerapkan Lumetri color grading, penyeimbangan tekstur, serta layering audio di Premiere Pro.",
    },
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
