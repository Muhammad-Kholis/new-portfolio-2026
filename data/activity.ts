import type { LocalizedText } from "./i18n"

export type ActivityCategory =
  | "work"
  | "organization"
  | "competition"
  | "education"

export interface ActivityPhoto {
  src: string
  caption: LocalizedText
}

export interface ActivityVideo {
  src: string
  title: LocalizedText
  type?: "embed" | "file"
}

export interface ActivityDocument {
  title: LocalizedText
  url: string
  type?: "pdf" | "doc" | "other"
  note?: LocalizedText
}

export interface ActivityItem {
  id: string
  period: string
  title: LocalizedText
  organization: string
  category: ActivityCategory
  icon?: string
  description: LocalizedText
  highlights?: LocalizedText[]
  photos?: ActivityPhoto[]
  videos?: ActivityVideo[]
  documents?: ActivityDocument[]
  certificateUrl?: string
}

export function getActivityHref(item: ActivityItem): string {
  return `/activity/${item.id}`
}

function mapActivityPhotos(
  folder: string,
  files: string[],
  enPrefix: string,
  idPrefix: string
): ActivityPhoto[] {
  return files.map((file, idx) => ({
    src: `/Activity/${folder}/${file}`,
    caption: {
      en: `${enPrefix} — #${idx + 1}`,
      id: `${idPrefix} — #${idx + 1}`,
    },
  }))
}

const diskominsaPhotoFiles = Array.from(
  { length: 17 },
  (_, i) => `Dokumentasi (${i + 1}).webp`
)

const ftpPolicy2024PhotoFiles = Array.from(
  { length: 43 },
  (_, i) => `Dokumentasi (${i}).webp`
)

const kmipnPhotoFiles = Array.from(
  { length: 17 },
  (_, i) => `KMIPN (${i + 1}).webp`
)

const smkPhotoFiles = [
  "1 (1).jpg",
  "1 (2).jpg",
  "1 (3).jpg",
  "1 (4).jpg",
  "1 (5).jpg",
  "1 (6).jpg",
  "2 (1).jpg",
  "2 (2).jpg",
  "2 (3).jpg",
  "2 (4).jpg",
  "2 (5).jpg",
  "2 (6).jpg",
  "3.jpeg",
  "4 (1).jpeg",
  "4 (2).jpeg",
  "4 (3).jpeg",
  "4 (4).jpeg",
  "4 (5).jpeg",
  "5 (1).webp",
  "5 (2).webp",
  "6 (1).webp",
  "6 (2).webp",
  "6 (3).webp",
  "6 (4).webp",
  "6 (5).webp",
  "7 (1).jpeg",
  "7 (2).jpeg",
  "8 (1).jpeg",
  "8 (2).jpeg",
  "9 (1).jpeg",
  "9 (2).jpeg",
  "10 (1).webp",
  "10 (2).webp",
]

export const activityList: ActivityItem[] = [
  {
    id: "tapugha",
    period: "Apr 2026 — Sep 2026",
    title: {
      en: "Fullstack Developer",
      id: "Fullstack Developer",
    },
    organization: "Tapugha Tech (Remote)",
    category: "work",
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
    category: "work",
    icon: "/Icon/DiskominsaBandaAceh.jpg",
    description: {
      en: "Developed and maintained provincial government digital service mobile applications using Flutter and Firebase, collaborating with the IT team for user-friendly public services.",
      id: "Mengembangkan dan memelihara aplikasi mobile untuk layanan digital pemerintah provinsi menggunakan Flutter dan Firebase bersama tim IT.",
    },
    photos: mapActivityPhotos(
      "Diskominsa Aceh - Mobile Developer Intern",
      diskominsaPhotoFiles,
      "Mobile Developer Intern Documentation — Diskominsa Aceh",
      "Dokumentasi Magang Mobile Developer — Diskominsa Aceh"
    ),
  },
  {
    id: "cmd-usk-2025",
    period: "Nov 2025",
    title: {
      en: "Finalist — UI/UX Competition, Computer Multi-Challenge Day 2025",
      id: "Finalis — Kompetisi UI/UX, Computer Multi-Challenge Day 2025",
    },
    organization: "Universitas Syiah Kuala",
    category: "competition",
    description: {
      en: "Selected as a finalist in the UI/UX design competition at Computer Multi-Challenge Day (CMD) 2025, designing user-centered digital product solutions and interactive prototypes.",
      id: "Terpilih sebagai finalis pada kompetisi desain UI/UX di ajang Computer Multi-Challenge Day (CMD) 2025 dengan merancang solusi produk digital yang berpusat pada pengguna.",
    },
    certificateUrl: "/Sertifikat/Sertifikat Finalis CMD USK 2025.pdf",
    documents: [
      {
        title: {
          en: "Finalist Certificate — UI/UX CMD USK 2025",
          id: "Sertifikat Finalis — UI/UX CMD USK 2025",
        },
        url: "/Sertifikat/Sertifikat Finalis CMD USK 2025.pdf",
        type: "pdf",
        note: { en: "PDF Certificate • Universitas Syiah Kuala", id: "Sertifikat PDF • Universitas Syiah Kuala" },
      },
    ],
    photos: [
      {
        src: "/Sertifikat/thumbnails/cmd-usk-2025.jpg",
        caption: {
          en: "Finalist Certificate — UI/UX Computer Multi-Challenge Day 2025 (USK)",
          id: "Sertifikat Finalis — UI/UX Computer Multi-Challenge Day 2025 (USK)",
        },
      },
    ],
  },
  {
    id: "pei-policy-2025",
    period: "2025",
    title: {
      en: "Design & Publication Committee — PEI UKM POLICY",
      id: "Panitia Desain & Publikasi — PEI UKM POLICY",
    },
    organization: "UKM POLICY — Politeknik Negeri Lhokseumawe",
    category: "organization",
    icon: "/Icon/UKMPolicy.png",
    description: {
      en: "Produced visual identity, event banners, participant & committee badges, and digital publication assets for the PEI UKM POLICY campus event.",
      id: "Merancang identitas visual, spanduk acara, tanda pengenal panitia & peserta, serta materi publikasi digital untuk kegiatan PEI UKM POLICY.",
    },
    videos: [
      {
        src: "https://www.youtube.com/embed/gszbLwFKK-k",
        type: "embed",
        title: {
          en: "PEI 2025 Documentation | UKM POLICY",
          id: "Dokumentasi PEI 2025 | UKM POLICY",
        },
      },
    ],
    photos: [
      {
        src: "/Portfolio/DesignPortfolio/Spanduk - PEI - UKM POLICY 2025.png",
        caption: {
          en: "Official Event Banner — PEI UKM POLICY 2025",
          id: "Spanduk Resmi Kegiatan — PEI UKM POLICY 2025",
        },
      },
      {
        src: "/Portfolio/DesignPortfolio/Badge Panitia - PEI - UKM POLICY 2025.png",
        caption: {
          en: "Committee ID Badge — PEI UKM POLICY 2025",
          id: "Tanda Pengenal Panitia — PEI UKM POLICY 2025",
        },
      },
    ],
  },
  {
    id: "komit-pnl",
    period: "2024 — 2025",
    title: {
      en: "Digihub Division Member — Komit PNL",
      id: "Anggota Divisi Digihub — Komit PNL",
    },
    organization: "Politeknik Negeri Lhokseumawe",
    category: "organization",
    icon: "/Icon/PoliteknikNegeriLhokseumawe.png",
    description: {
      en: "Designed and produced creative visual assets and high-quality digital publication materials to support organization events and branding.",
      id: "Merancang dan menyediakan aset visual kreatif serta materi publikasi digital berkualitas tinggi untuk mendukung kegiatan dan branding organisasi.",
    },
    photos: [
      {
        src: "/Dokumentasi/komitpnl.webp",
        caption: {
          en: "Digihub Division — Komit PNL Creative & Branding Team (2024–2025)",
          id: "Divisi Digihub — Tim Kreatif & Branding Komit PNL (2024–2025)",
        },
      },
    ],
  },
  {
    id: "ftp-policy-2024",
    period: "2024",
    title: {
      en: "Festival Technology Policy II",
      id: "Festival Technology Policy II",
    },
    organization: "UKM POLICY — Politeknik Negeri Lhokseumawe",
    category: "organization",
    icon: "/Icon/UKMPolicy.png",
    description: {
      en: "Contributed to visual branding, stage backdrop design, event documentation, and aftermovie video production for Festival Technology Policy II 2024.",
      id: "Berkontribusi dalam branding visual, desain backdrop panggung, dokumentasi acara, serta produksi video aftermovie untuk Festival Technology Policy II 2024.",
    },
    videos: [
      {
        src: "https://www.youtube.com/embed/-FnK6Ccs7TQ",
        type: "embed",
        title: {
          en: "Festival Technology POLICY II – 2024 Aftermovie",
          id: "Aftermovie Festival Technology POLICY II – 2024",
        },
      },
    ],
    photos: [
      {
        src: "/Portfolio/DesignPortfolio/Backdrop Festival Technology Policy II - UKM POLICY 2024.png",
        caption: {
          en: "Stage Backdrop Design — Festival Technology Policy II 2024",
          id: "Desain Backdrop Panggung — Festival Technology Policy II 2024",
        },
      },
      ...mapActivityPhotos(
        "Festival Technology Policy II 2024",
        ftpPolicy2024PhotoFiles,
        "Festival Technology Policy II 2024 Documentation",
        "Dokumentasi Festival Technology Policy II 2024"
      ),
    ],
  },
  {
    id: "kmipn-vi-2024",
    period: "Mar 2024",
    title: {
      en: "National Finalist — Hackathon KMIPN VI",
      id: "Finalis Nasional — Hackathon KMIPN VI",
    },
    organization: "Politeknik Negeri Jakarta",
    category: "competition",
    description: {
      en: "Represented Politeknik Negeri Lhokseumawe as a national finalist in the Hackathon category at Kompetisi Mahasiswa Informatika Politeknik Nasional (KMIPN) VI.",
      id: "Mewakili Politeknik Negeri Lhokseumawe sebagai finalis nasional kategori Hackathon pada Kompetisi Mahasiswa Informatika Politeknik Nasional (KMIPN) VI.",
    },
    certificateUrl: "/Sertifikat/Sertifikat Finalis KMIPN 2024.pdf",
    documents: [
      {
        title: {
          en: "National Finalist Certificate — Hackathon KMIPN VI (2024)",
          id: "Sertifikat Finalis Nasional — Hackathon KMIPN VI (2024)",
        },
        url: "/Sertifikat/Sertifikat Finalis KMIPN 2024.pdf",
        type: "pdf",
        note: { en: "PDF Certificate • Politeknik Negeri Jakarta", id: "Sertifikat PDF • Politeknik Negeri Jakarta" },
      },
    ],
    photos: [
      {
        src: "/Dokumentasi/kmipn.webp",
        caption: {
          en: "Finalist at Hackathon KMIPN VI — Politeknik Negeri Jakarta (2024)",
          id: "Finalis Hackathon KMIPN VI — Politeknik Negeri Jakarta (2024)",
        },
      },
      {
        src: "/Sertifikat/thumbnails/kmipn-2024.jpg",
        caption: {
          en: "National Finalist Certificate — Hackathon KMIPN VI (2024)",
          id: "Sertifikat Finalis Nasional — Hackathon KMIPN VI (2024)",
        },
      },
      ...mapActivityPhotos(
        "Finalis Hackathon KMIPN VI 2024",
        kmipnPhotoFiles,
        "Hackathon KMIPN VI Documentation",
        "Dokumentasi Hackathon KMIPN VI"
      ),
    ],
  },
  {
    id: "ukm-policy-2023",
    period: "2023 — 2024",
    title: {
      en: "Head of Programming Division — UKM POLICY (Linux Community)",
      id: "Ketua Bidang Pemrograman — UKM POLICY (Linux Community)",
    },
    organization: "Politeknik Negeri Lhokseumawe",
    category: "organization",
    icon: "/Icon/UKMPolicy.png",
    description: {
      en: "Led application development initiatives, maintained the organization's official website, and supported campus tech events such as Cyber Day 2023.",
      id: "Memimpin pengembangan kebutuhan aplikasi, melakukan pemeliharaan situs web resmi organisasi, serta mendukung kegiatan teknologi kampus seperti Cyber Day 2023.",
    },
    certificateUrl:
      "/Sertifikat/Sertifikat Pengurus UKM POLICY -  Muhammad Kholis_rotated.pdf",
    documents: [
      {
        title: {
          en: "Board Certificate — Head of Programming Division, UKM POLICY",
          id: "Sertifikat Pengurus — Ketua Bidang Pemrograman UKM POLICY",
        },
        url: "/Sertifikat/Sertifikat Pengurus UKM POLICY -  Muhammad Kholis_rotated.pdf",
        type: "pdf",
        note: { en: "PDF Certificate • Politeknik Negeri Lhokseumawe", id: "Sertifikat PDF • Politeknik Negeri Lhokseumawe" },
      },
    ],
    photos: [
      {
        src: "/Dokumentasi/ukmpolicy.webp",
        caption: {
          en: "UKM POLICY (Linux Community) — Politeknik Negeri Lhokseumawe",
          id: "UKM POLICY (Linux Community) — Politeknik Negeri Lhokseumawe",
        },
      },
      {
        src: "/Sertifikat/thumbnails/ukm-policy-2023-2024.jpg",
        caption: {
          en: "Board Certificate — Head of Programming Division, UKM POLICY (2023–2024)",
          id: "Sertifikat Pengurus — Ketua Bidang Pemrograman UKM POLICY (2023–2024)",
        },
      },
    ],
  },
  {
    id: "freelance",
    period: "2022 — Present",
    title: {
      en: "Freelance Full Stack & Mobile Developer",
      id: "Freelance Full Stack & Mobile Developer",
    },
    organization: "Self-employed (Remote)",
    category: "work",
    description: {
      en: "Delivered end-to-end client web and mobile applications from UI/UX design to backend integration using Next.js, React, Flutter, Firebase, and Supabase.",
      id: "Menyelesaikan berbagai proyek klien aplikasi web dan mobile secara end-to-end mulai dari desain UI/UX hingga integrasi backend dengan Next.js, React, Flutter, Firebase, dan Supabase.",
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
    category: "education",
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
    category: "education",
    icon: "/Icon/SMK2Langsa.jpg",
    description: {
      en: "Vocational foundation in software engineering, programming fundamentals, and web development.",
      id: "Fondasi kejuruan di bidang rekayasa perangkat lunak, dasar pemrograman, dan pengembangan web.",
    },
    photos: mapActivityPhotos(
      "SMK Negeri 2 Kota Langsa - RPL",
      smkPhotoFiles,
      "SMK Negeri 2 Kota Langsa — Software Engineering",
      "SMK Negeri 2 Kota Langsa — Rekayasa Perangkat Lunak"
    ),
  },
]

export function getAllActivityPhotos(): ActivityPhoto[] {
  return activityList.flatMap((item) => item.photos ?? [])
}

export function getTopActivityPhotos(limit = 6): ActivityPhoto[] {
  const pools = activityList
    .map((item) => {
      const photos = (item.photos ?? []).filter(
        (photo) => !photo.src.startsWith("/Sertifikat/")
      )
      const directPhotos = photos.filter(
        (photo) =>
          photo.src.startsWith("/Activity/") ||
          photo.src.startsWith("/Dokumentasi/")
      )
      const otherPhotos = photos.filter(
        (photo) =>
          !photo.src.startsWith("/Activity/") &&
          !photo.src.startsWith("/Dokumentasi/")
      )
      return [...directPhotos, ...otherPhotos]
    })
    .filter((pool) => pool.length > 0)

  const picked: ActivityPhoto[] = []
  let round = 0

  while (picked.length < limit) {
    let addedInRound = false
    for (const pool of pools) {
      if (round < pool.length) {
        picked.push(pool[round])
        addedInRound = true
        if (picked.length >= limit) break
      }
    }
    if (!addedInRound) break
    round++
  }

  return picked
}
