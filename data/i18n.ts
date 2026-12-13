export type Locale = "en" | "id"

export interface LocalizedText {
  en: string
  id: string
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en
}

export const uiDictionary = {
  nav: {
    platform: { en: "Platform", id: "Platform" },
    venture: { en: "Creative & Tech", id: "Kreatif & Teknologi" },
    home: { en: "Home", id: "Beranda" },
    dashboard: { en: "Dashboard", id: "Dasbor" },
    projects: { en: "Projects", id: "Proyek" },
    activity: { en: "Activity", id: "Aktivitas" },
    about: { en: "About", id: "Tentang" },
    gallery: { en: "Gallery", id: "Galeri" },
    contact: { en: "Contact", id: "Kontak" },
  },
  sidebar: {
    visitedPrefix: { en: "This site has been visited", id: "Situs ini telah dikunjungi" },
    visitedSuffix: { en: "times", id: "kali" },
    toggleTheme: { en: "Toggle theme", id: "Ubah tema" },
    toggleLang: { en: "Switch language", id: "Ganti bahasa" },
    toggleFocus: { en: "Toggle focus width", id: "Mode fokus lebar" },
    menu: { en: "Menu", id: "Menu" },
  },
  home: {
    greeting: { en: "Hi, I'm", id: "Halo, saya" },
    toolsTitle: { en: "Tools That I Have Used", id: "Tools yang Saya Gunakan" },
    featuredTitle: { en: "Featured Works", id: "Karya Pilihan" },
    featuredSubtitle: {
      en: "Selected cross-disciplinary works across engineering, design, and visual production.",
      id: "Karya pilihan lintas disiplin di bidang rekayasa perangkat lunak, desain, dan produksi visual.",
    },
    viewAllProjects: { en: "View all projects", id: "Lihat semua proyek" },
    viewResume: { en: "View Resume", id: "Lihat Resume" },
    downloadResume: { en: "Download Resume", id: "Unduh Resume" },
    filterAll: { en: "All", id: "Semua" },
  },
  disciplines: {
    all: { en: "All", id: "Semua" },
    it: { en: "IT & Programming", id: "IT & Pemrograman" },
    design: { en: "Design", id: "Desain" },
    editing: { en: "Video Editing", id: "Video Editing" },
    photography: { en: "Photography", id: "Fotografi" },
    videography: { en: "Videography", id: "Videografi" },
  },
  projects: {
    title: { en: "Projects", id: "Proyek" },
    subtitle: {
      en: "A curated archive of software systems, brand & UI designs, motion edits, and visual storytelling.",
      id: "Arsip kurasi sistem perangkat lunak, desain UI & merek, penyuntingan video, serta karya visual.",
    },
    searchPlaceholder: {
      en: "Search projects, tools, or tags...",
      id: "Cari proyek, tools, atau tag...",
    },
    emptyTitle: { en: "No matching projects", id: "Tidak ada proyek yang cocok" },
    emptyDesc: {
      en: "Try clearing the search query or switching discipline filters.",
      id: "Coba hapus kata kunci pencarian atau pilih kategori disiplin lain.",
    },
    backToProjects: { en: "Back to Projects", id: "Kembali ke Proyek" },
    previousProject: { en: "Previous", id: "Sebelumnya" },
    nextProject: { en: "Next", id: "Berikutnya" },
    overview: { en: "Overview", id: "Ringkasan" },
    challengeSolution: { en: "Challenge & Solution", id: "Tantangan & Solusi" },
    techStack: { en: "Tech Stack", id: "Teknologi" },
    deliverables: { en: "Deliverables", id: "Hasil Karya" },
    gallery: { en: "Gallery", id: "Galeri" },
    cameraExif: { en: "Camera & EXIF Metadata", id: "Metadata Kamera & EXIF" },
    productionInfo: { en: "Production Details", id: "Detail Produksi" },
    liveDemo: { en: "Live Demo", id: "Demo Langsung" },
    playStore: { en: "Google Play", id: "Google Play" },
    sourceCode: { en: "Source Code", id: "Kode Sumber" },
    designFile: { en: "Design File", id: "File Desain" },
    screenshots: { en: "Screenshots", id: "Tangkapan Layar" },
  },
  dashboard: {
    title: { en: "Portfolio Dashboard", id: "Dasbor Portofolio" },
    subtitle: {
      en: "Live overview of multi-disciplinary output, monthly production cadence, and project archive.",
      id: "Ringkasan produktivitas lintas disiplin, tren produksi bulanan, dan arsip proyek.",
    },
    chartTitle: { en: "Creative & Engineering Output", id: "Aktivitas Kreatif & Engineering" },
    chartSubtitle: {
      en: "Monthly deliverables across IT, Design, and Photo/Video",
      id: "Output bulanan untuk kategori IT, Desain, dan Foto/Video",
    },
    tableTitle: { en: "Project Archive Log", id: "Log Arsip Proyek" },
  },
  about: {
    title: { en: "About Me", id: "Tentang Saya" },
    subtitle: {
      en: "Bridging systems engineering with visual craft across code, design, and motion.",
      id: "Menjembatani rekayasa sistem dengan karya visual melalui kode, desain, dan sinematografi.",
    },
    downloadCv: { en: "Download CV", id: "Unduh CV" },
    experienceTitle: { en: "Experience & Education", id: "Pengalaman & Pendidikan" },
    experienceOnlyTitle: { en: "Experience", id: "Pengalaman" },
    workExperienceTitle: { en: "Work Experience", id: "Pengalaman Kerja" },
    orgExperienceTitle: { en: "Organizational Experience", id: "Pengalaman Organisasi" },
    educationTitle: { en: "Education", id: "Pendidikan" },
    gearTitle: { en: "Gear & Workstation", id: "Perangkat & Workstation" },
    certificationsTitle: { en: "Certifications & Highlights", id: "Sertifikasi & Pencapaian" },
    documentationTitle: {
      en: "Documentation & Highlights",
      id: "Dokumentasi & Kegiatan",
    },
    viewAllGallery: {
      en: "View Full Gallery",
      id: "Lihat Semua Galeri",
    },
  },
  gallery: {
    kicker: {
      en: "Documentation & Highlights",
      id: "Dokumentasi & Kegiatan",
    },
    title: {
      en: "Documentation Gallery",
      id: "Galeri Dokumentasi",
    },
    subtitle: {
      en: "Visual documentation across internships, national competitions, campus organizations, and tech events.",
      id: "Kumpulan dokumentasi visual dari kegiatan magang, kompetisi nasional, organisasi kampus, serta acara teknologi.",
    },
    filterAll: { en: "All", id: "Semua" },
    filterGallery: { en: "Gallery", id: "Galeri" },
    filterWork: { en: "Work & Internship", id: "Kerja & Magang" },
    filterOrganization: { en: "Organization & Events", id: "Organisasi & Kegiatan" },
    filterCompetition: { en: "Competitions", id: "Kompetisi" },
    viewActivityTimeline: {
      en: "View Activity Timeline",
      id: "Lihat Linimasa Aktivitas",
    },
  },
  activity: {
    title: { en: "Activity & Documentation", id: "Aktivitas & Dokumentasi" },
    subtitle: {
      en: "A chronological timeline of work, organizations, competitions, events, and visual documentation.",
      id: "Linimasa kronologis dari seluruh pekerjaan, organisasi, kompetisi, kegiatan, serta dokumentasinya.",
    },
    timelineTitle: { en: "Activity Timeline", id: "Linimasa Aktivitas" },
    filterAll: { en: "All", id: "Semua" },
    filterWork: { en: "Work & Freelance", id: "Kerja & Freelance" },
    filterOrganization: { en: "Organization & Events", id: "Organisasi & Kegiatan" },
    filterCompetition: { en: "Competitions", id: "Kompetisi" },
    filterEducation: { en: "Education", id: "Pendidikan" },
    documentationLabel: { en: "Documentation", id: "Dokumentasi" },
    viewCertificate: { en: "View Certificate", id: "Lihat Sertifikat" },
    viewDetails: { en: "View Details", id: "Lihat Detail" },
    backToActivity: { en: "Back to Activity", id: "Kembali ke Aktivitas" },
    overview: { en: "Overview", id: "Ringkasan" },
    highlights: { en: "Key Highlights", id: "Poin Utama" },
    videoDocumentation: { en: "Video Documentation", id: "Dokumentasi Video" },
    photoDocumentation: { en: "Photo Documentation", id: "Dokumentasi Foto" },
    documentsFiles: { en: "Documents & Files", id: "Dokumen & Berkas" },
    openFile: { en: "Open", id: "Buka" },
    downloadFile: { en: "Download", id: "Unduh" },
    previousActivity: { en: "Previous", id: "Sebelumnya" },
    nextActivity: { en: "Next", id: "Berikutnya" },
    noMedia: {
      en: "No additional photo, video, or document files attached for this activity yet.",
      id: "Belum ada dokumentasi foto, video, atau berkas tambahan untuk aktivitas ini.",
    },
    galleryTitle: { en: "All Documentation Gallery", id: "Galeri Seluruh Dokumentasi" },
  },
  contact: {
    title: { en: "Get in Touch", id: "Hubungi Saya" },
    subtitle: {
      en: "Open for full-stack engineering, UI/UX design, commercial editing, and visual production.",
      id: "Terbuka untuk kolaborasi pengembangan web, desain UI/UX, video editing, dan produksi visual.",
    },
    formTitle: { en: "Send a Project Inquiry", id: "Kirim Permintaan Proyek" },
    nameLabel: { en: "Full Name", id: "Nama Lengkap" },
    emailLabel: { en: "Email Address", id: "Alamat Email" },
    disciplineLabel: { en: "Project Discipline", id: "Kategori Layanan" },
    budgetLabel: { en: "Estimated Budget (Optional)", id: "Estimasi Anggaran (Opsional)" },
    messageLabel: { en: "Project Brief", id: "Detail Proyek" },
    submitBtn: { en: "Send Inquiry", id: "Kirim Pesan" },
    directTitle: { en: "Direct Channels", id: "Kontak Langsung" },
  },
  studio: {
    title: { en: "Kholis Creative & Tech", id: "Kholis Kreatif & Teknologi" },
    subtitle: {
      en: "Independent studio practice delivering end-to-end digital products and visual campaigns.",
      id: "Praktik studio independen yang menghadirkan produk digital dan kampanye visual secara menyeluruh.",
    },
    servicesTitle: { en: "Core Services", id: "Layanan Utama" },
    workflowTitle: { en: "Collaboration Workflow", id: "Alur Kerja Sama" },
    ctaButton: { en: "Start a Project", id: "Mulai Proyek" },
  },
} as const
