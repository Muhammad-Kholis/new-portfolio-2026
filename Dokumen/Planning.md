# Planning & Milestone — Multi-Disciplinary Personal Portfolio

Dokumen ini berisi rencana teknis, penyesuaian desain dari template dashboard shadcn (`Next.js 16.4.6`, `React 19`, `Tailwind CSS v4`), serta milestone pengerjaan untuk membangun **Personal Portfolio Multi-Disiplin** yang mengadopsi gaya visual minimalis-editorial seperti referensi (`Dokumen/Referensi.png`).

---

## 1. Ringkasan Proyek & Tujuan

- **Tujuan Utama**: Mengubah template dashboard shadcn menjadi website portfolio personal yang bersih, modern, dan responsif dengan struktur sidebar kiri + area konten utama berbingkai (*framed editorial layout*).
- **Cakupan Bidang (Multi-Disiplin)**:
  1. **IT / Programming** (Web & App Development, Backend, Frontend, DevOps)
  2. **Desain** (UI/UX Design, Graphic Design, Branding)
  3. **Video Editing & Motion** (Commercial Edit, Reels/Short-form, Motion Graphics, Color Grading)
  4. **Fotografi** (Portrait, Event, Product, Street/Editorial)
  5. **Videografi** (Shooting, Cinematography, DOP, Documentary/Event)
  6. *Fleksibel untuk kategori tambahan di masa depan melalui konfigurasi data terpusat.*
- **Stack yang Sudah Tersedia di Proyek**:
  - Framework: `Next.js 16.4.6` (App Router) & `React 19.3.1`
  - Styling & UI: `Tailwind CSS v4`, `@base-ui/react`, `shadcn`, `tw-animate-css`
  - Ikon & Visualisasi: `@tabler/icons-react`, `recharts`
  - Utilitas: `next-themes` (Dark/Light mode), `zod` (validasi form), `sonner` (toast notification), `@tanstack/react-table`

---

## 2. Analisis Referensi & Penyesuaian Desain

Berdasarkan gambar referensi (`Dokumen/Referensi.png`), elemen visual utama yang diadopsi dan disesuaikan:

### A. Layout Frame (Shell Utama)
- **Centered Container**: Kontainer utama berada di tengah layar (`max-w-6xl`) dengan garis batas vertikal halus di sisi kiri dan kanan.
- **Outer Background Pattern**: Area kosong di luar kontainer utama (pada layar desktop lebar) memiliki pola garis diagonal tipis (*subtle diagonal stripes*) untuk memberikan kesan editorial tanpa mengganggu fokus baca.
- **Responsif Mobile**: Pada layar kecil, sidebar berubah menjadi *drawer/sheet* dengan header ringkas di bagian atas.

### B. Sidebar Kiri (Refactor `components/app-sidebar.tsx`)
1. **Header Profil**:
   - Foto profil bergaya kartu bertumpuk (*stacked photo card* — foto utama di depan dengan lapisan bayangan/foto lain di belakang).
   - Nama Lengkap dan `@handle` di bawah foto.
2. **Menu Utama (`Platform`)**:
   - `Home` (`/`)
   - `Dashboard` (`/dashboard`)
   - `Projects` (`/projects`)
   - `About` (`/about`)
   - `Contact` (`/contact`)
3. **Menu Sekunder (`Creative & Tech Venture` / `Services`)**:
   - Menggantikan bagian *Startup Journey* pada referensi menjadi halaman khusus untuk **Studio / Brand Pribadi / Layanan Freelance** (`/studio` atau `/services`).
4. **Footer Utility Bar**:
   - Tombol kontrol 3-segmen:
     1. **Theme Toggle** (Light / Dark / System)
     2. **Language Switcher** (`ID` / `EN`)
     3. **Focus Mode / Quick Command** (expand layout atau command palette)
   - Teks **Visitor Counter** di bagian paling bawah (contoh: `This site has been visited X times`).

### C. Halaman Home (`/`)
1. **Hero Section**:
   - Sapaan personal (`Hi, I'm [Nama] 👋`).
   - Baris status ringkas: Lokasi (`Based in ...`) • Status ketersediaan (`Available for projects` / `Working remotely`).
   - Bio singkat 3–4 baris yang merangkum identitas lintas-disiplin (IT + Kreatif).
   - Badge/pill bidang keahlian yang bisa diklik menuju halaman proyek terkait.
2. **Highlight Metrics Row**:
   - 3 kolom metrik sejajar dengan pembatas vertikal halus (menggantikan metrik tunggal IT pada referensi menjadi lintas-disiplin):
     - Kolom 1: Total Proyek Selesai (IT & Kreatif)
     - Kolom 2: Tahun Pengalaman / Bidang Keahlian Utama
     - Kolom 3: Klien / Kolaborasi / Kontribusi
3. **Tools & Skills Matrix (*"Tools That I Have Used"*)**:
   - Grid tabel 3 kolom dengan ikon + nama tool dan indikator jumlah item di kanan atas tiap kategori.
   - Dilengkapi tab filter opsional (*All*, *IT & Dev*, *Design*, *Editing & Motion*, *Photo & Video*) agar tidak terlalu panjang:
     - **IT & Programming**: TypeScript, JavaScript, Next.js, React, Node.js, Laravel, Tailwind CSS, PostgreSQL, Docker, Git, dll.
     - **Design & Visual**: Figma, Adobe Photoshop, Adobe Illustrator, Canva, Blender, dll.
     - **Video Editing & Motion**: Adobe Premiere Pro, After Effects, DaVinci Resolve, CapCut, dll.
     - **Photography & Videography**: Adobe Lightroom, Capture One, Camera/Lens/Gimbal/Drone/Lighting workflow, dll.

---

## 3. Arsitektur Halaman & Fitur Multi-Disiplin

| Rute | Nama Halaman | Fungsi & Fitur Utama |
| :--- | :--- | :--- |
| `/` | **Home** | Hero personal, Highlight Metrics (3 kolom), Featured Works singkat, dan Tools & Skills Matrix multi-kategori. |
| `/projects` | **Projects** | Showcase karya dengan filter kategori (`All`, `IT & Programming`, `Design`, `Video Editing`, `Photography`, `Videography`), pencarian, dan filter tag. |
| `/projects/[slug]` | **Project Detail** | Halaman detail adaptif sesuai tipe proyek (Case Study IT, Galeri + EXIF Fotografi, Mockup Desain, Video Player Editing/Videografi) + navigasi prev/next. |
| `/dashboard` | **Dashboard** | Memanfaatkan komponen dashboard shadcn (`SectionCards`, `ChartAreaInteractive`, `DataTable`) untuk menampilkan statistik karya per disiplin, grafik aktivitas bulanan, status ketersediaan, dan log proyek terbaru. |
| `/about` | **About** | Profil lengkap, timeline pengalaman kerja/organisasi/pendidikan, daftar **Gear & Workstation** (Dev PC/Laptop + Kamera/Lensa/Audio/Lighting), sertifikasi, dan tombol unduh CV. |
| `/contact` | **Contact** | Tautan sosial media & kontak langsung, serta Form Inquiry interaktif (validasi `zod` + notifikasi `sonner`) dengan pilihan kategori layanan. |
| `/studio` | **Studio / Services** *(Opsional)* | Profil brand/studio pribadi, daftar layanan (Web Dev, Desain, Editing, Foto/Video), dan alur kerja sama. |

### Tampilan Adaptif pada `/projects` & `/projects/[slug]`
- **IT / Programming**: Badge tech stack, link Live Demo & GitHub Repository, ringkasan arsitektur/tantangan & solusi.
- **Desain**: Galeri gambar resolusi tinggi, preview UI/mockup, link Figma/Behance/Dribbble.
- **Fotografi**: Grid galeri/masonry, Lightbox zoom, serta metadata kamera/EXIF (Kamera, Lensa, Focal Length, Aperture, Shutter Speed, ISO).
- **Video Editing & Videografi**: Embed player (YouTube/Vimeo/MP4 preview), peran (*Editor*, *Videographer*, *Colorist*, *DOP*), serta software & gear yang digunakan.

---

## 4. Arsitektur Teknis & Struktur Folder

```text
app/
├── layout.tsx              # Shared shell: ThemeProvider, LanguageProvider, SidebarProvider, Framed Container
├── globals.css             # Styling global, Tailwind v4 tokens, subtle diagonal outer pattern
├── page.tsx                # Halaman Home (/)
├── dashboard/
│   └── page.tsx            # Halaman Dashboard (/dashboard) - adaptasi data portfolio
├── projects/
│   ├── page.tsx            # Katalog Projects multi-disiplin (/projects)
│   └── [slug]/
│       └── page.tsx        # Detail Project adaptif (/projects/[slug])
├── about/
│   └── page.tsx            # Halaman About, Timeline & Gear (/about)
├── contact/
│   └── page.tsx            # Halaman Contact & Inquiry Form (/contact)
├── studio/
│   └── page.tsx            # Halaman Studio / Services (/studio)
└── api/
    └── visits/
        └── route.ts        # Endpoint ringan untuk Visitor Counter

components/
├── app-sidebar.tsx         # Sidebar editorial (Stacked Avatar, Platform Nav, Studio, Utility Footer)
├── mobile-header.tsx       # Header responsif khusus tampilan mobile
├── home/                   # HeroSection, HighlightMetrics, ToolsMatrix, FeaturedProjects
├── projects/               # ProjectCard, ProjectFilters, LightboxGallery, VideoEmbed, ExifBadge
├── dashboard/              # Adaptasi SectionCards, ChartAreaInteractive, DataTable untuk portfolio
└── ui/                     # Komponen shadcn bawaan

data/
├── profile.ts              # Biodata, handle, lokasi, status, social links, metrik utama
├── tools.ts                # Daftar tools & skills per kategori disiplin
├── projects.ts             # Data proyek lintas-disiplin dengan TypeScript union/discriminated types
├── experience.ts           # Timeline pengalaman, edukasi, sertifikasi, dan daftar gear
└── i18n.ts                 # Kamus teks bilingual (ID / EN)
```

> **Catatan Kebersihan Kode**: Setelah migrasi data dashboard ke `data/projects.ts`, file dummy bawaan template (seperti `app/dashboard/data.json` dan komponen nav yang tidak terpakai) akan dibersihkan agar repositori tetap rapi.

---

## 5. Roadmap & Milestone Pengerjaan

### Milestone 1 — Fondasi Layout, Tema & Data Schema
- [ ] Membuat schema TypeScript dan data placeholder multi-disiplin di folder `data/` (`profile.ts`, `tools.ts`, `projects.ts`, `experience.ts`).
- [ ] Mengimplementasikan *framed layout container* (max-width, border vertikal halus, dan outer diagonal stripe pattern) serta shared `SidebarProvider` di `app/layout.tsx`.
- [ ] Melakukan refactor `components/app-sidebar.tsx` sesuai referensi:
  - Stacked photo card avatar, nama, dan `@handle`.
  - Navigasi `Platform` (`Home`, `Dashboard`, `Projects`, `About`, `Contact`) & `Studio/Services`.
  - Footer utility bar (Theme Toggle, Language Toggle `ID`/`EN`, Focus/Expand mode, dan placeholder Visitor Counter).
- [ ] Menambahkan header mobile & drawer sidebar yang responsif.

### Milestone 2 — Halaman Home (`/`)
- [ ] Membangun `HeroSection` (sapaan, lokasi & status ketersediaan, bio lintas-disiplin, serta badge keahlian).
- [ ] Membangun `HighlightMetrics` (grid 3 kolom dengan border halus).
- [ ] Membangun `ToolsMatrix` ("Tools That I Have Used") dengan grid 3 kolom per kategori, counter jumlah item, dan tab filter disiplin (*All*, *IT*, *Design*, *Editing*, *Photo & Video*).
- [ ] Menambahkan section ringkas `FeaturedProjects` dengan tautan langsung ke `/projects`.

### Milestone 3 — Halaman Projects Multi-Disiplin (`/projects` & `/projects/[slug]`)
- [ ] Membangun halaman `/projects` dengan tab/pill filter disiplin (`All`, `IT & Programming`, `Design`, `Video Editing`, `Photography`, `Videography`), search input, dan grid card adaptif.
- [ ] Membuat komponen viewer khusus per disiplin:
  - **Lightbox Gallery + EXIF Metadata** untuk Fotografi & Desain.
  - **Video Player / Embed** untuk Video Editing & Videografi.
  - **Tech Stack & Case Study** untuk IT / Programming.
- [ ] Membangun halaman detail `/projects/[slug]` lengkap dengan navigasi proyek sebelumnya/berikutnya.

### Milestone 4 — Halaman Dashboard (`/dashboard`)
- [ ] Mengadaptasi `SectionCards` untuk ringkasan jumlah karya per kategori & status ketersediaan.
- [ ] Mengadaptasi `ChartAreaInteractive` untuk visualisasi tren proyek/aktivitas kreatif & coding.
- [ ] Mengadaptasi `DataTable` untuk daftar arsip proyek beserta kategori, tahun, peran, dan status.
- [ ] Menghapus `app/dashboard/data.json` setelah integrasi data portfolio selesai.

### Milestone 5 — Halaman About, Contact & Studio (`/about`, `/contact`, `/studio`)
- [ ] Membangun halaman `/about`: cerita singkat, timeline pengalaman & pendidikan, daftar **Gear & Workstation** (Dev + Kamera/Audio/Lighting), dan tombol unduh CV.
- [ ] Membangun halaman `/contact`: daftar kontak/sosial media + Form Inquiry dengan validasi `zod` dan feedback toast `sonner`.
- [ ] Membangun halaman `/studio` (opsional): profil studio/layanan freelance dan alur kerja sama.

### Milestone 6 — Bilingual (`ID`/`EN`), Visitor Counter, SEO & Polishing
- [ ] Mengimplementasikan `LanguageProvider` agar tombol `ID` / `EN` di sidebar mengubah bahasa UI dan konten utama.
- [ ] Mengimplementasikan Visitor Counter melalui API route (`/api/visits`) dengan fallback yang aman.
- [ ] Optimasi aset gambar (`next/image`), konfigurasi metadata SEO & Open Graph per halaman.
- [ ] Audit tampilan Light/Dark mode dan responsivitas di berbagai ukuran layar.
- [ ] Verifikasi akhir dengan menjalankan `npm run typecheck`, `npm run lint`, dan `npm run build`.

---

## 6. Konfirmasi Sebelum Memulai Milestone 1

Sebelum mulai menulis kode pada **Milestone 1**, silakan konfirmasi beberapa preferensi berikut (bisa diubah kapan saja melalui folder `data/`):
1. **Identitas Profil**: Nama lengkap, `@handle`, lokasi, dan bio singkat yang ingin ditampilkan (atau gunakan data placeholder dulu).
2. **Struktur Menu**: Apakah halaman `Dashboard` dan `Studio/Services` tetap dipertahankan di sidebar, atau ada menu yang ingin diganti/dihapus?
3. **Sumber Konten**: Mulai dengan data statis TypeScript (`data/*.ts`) terlebih dahulu agar cepat, atau langsung diintegrasikan dengan MDX / CMS / Database?
4. **Bahasa Default**: Apakah bahasa bawaan saat pertama kali dibuka menggunakan **Bahasa Indonesia (`ID`)** atau **Bahasa Inggris (`EN`)**?
