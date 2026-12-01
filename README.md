# Muhammad Kholis — Multi-Disciplinary Portfolio

Website portfolio personal lintas disiplin (**IT & Pemrograman**, **Desain**, **Video Editing**, dan **Fotografi**) milik **Muhammad Kholis**, dibangun menggunakan **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, dan **shadcn/ui** (`@base-ui/react`).

---

## Fitur Utama

- **Navigasi Modern & Command Palette (`⌘K` / `Ctrl+K`)**: Top navbar responsif, pengalih bahasa **ID / EN** instan, **Light / Dark Mode**, serta pencarian cepat halaman & proyek.
- **Home Split Hero & Bento Showcase (`/`)**: Kartu identitas interaktif dengan *discipline switcher*, ringkasan metrik, klaster tools & keahlian, dan karya pilihan.
- **Timeline Proyek Multi-Disiplin (`/projects` & `/projects/[slug]`)**:
  - Ringkasan proyek, filter kategori (`All`, `IT & Programming`, `Design`, `Video Editing`, `Photography`), dan pencarian real-time.
  - Pengelompokan timeline per tahun (`2023`–`2026`).
  - Halaman detail adaptif per disiplin: Tech Stack & Arsitektur (IT), Palet & Deliverables (Desain), Video Embed (Video Editing), serta Metadata Kamera/EXIF (Fotografi).
  - Galeri **feed 3-kolom rapat** dan **LightboxModal** dengan fitur **Zoom In (`+`) / Zoom Out (`-`) / Reset (`0`)** serta navigasi **Prev / Next**.
- **Aktivitas & Dokumentasi (`/activity`)**: Riwayat organisasi (*Komit PNL*, *UKM POLICY*), galeri dokumentasi kegiatan (lightbox zoom), dan tautan sertifikat PDF.
- **Tentang & CV (`/about`)**: Pengalaman kerja, pendidikan, daftar stack & perangkat kreatif, sertifikasi, dan tombol unduh **CV PDF** (`public/resume-id.pdf`).
- **Kontak & Inquiry (`/contact`)**: Tautan kanal langsung (GitHub, LinkedIn, Email) dan formulir inquiry dengan validasi `zod` serta notifikasi `sonner`.
- **Visitor Counter API (`/api/visits`)**: Penghitung kunjungan ringan pada footer.

---

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router & Turbopack) + React `19.3.1`
- **Bahasa**: TypeScript `^5`
- **Styling & UI**: Tailwind CSS `v4`, `shadcn`, `@base-ui/react`, `tw-animate-css`
- **Ikon & Visual**: `@tabler/icons-react`, `recharts`
- **Utilitas**: `next-themes`, `zod`, `sonner`

---

## Struktur Direktori

```text
app/
├── page.tsx                  # Halaman Home (/)
├── projects/
│   ├── page.tsx              # Timeline & filter proyek (/projects)
│   └── [slug]/page.tsx       # Detail proyek adaptif (/projects/[slug])
├── activity/page.tsx         # Aktivitas, dokumentasi & sertifikat (/activity)
├── about/page.tsx            # Profil, pengalaman, stack & unduh CV (/about)
├── contact/page.tsx          # Kontak & form inquiry (/contact)
└── api/visits/route.ts       # API Visitor Counter

components/
├── home/                     # HeroSection, HighlightMetrics, ToolsMatrix, FeaturedProjects
├── projects/                 # ProjectsCatalog, ProjectDetailView, LightboxGallery, LightboxModal
├── activity/                 # ActivityView
├── about/                    # AboutView
├── contact/                  # ContactView
├── top-navbar.tsx            # Top navigation bar + mobile drawer
├── command-palette.tsx       # Quick search & action modal (⌘K)
├── site-footer.tsx           # Footer & visitor counter
└── ui/                       # Komponen shadcn

data/
├── profile.ts                # Biodata, kontak, metrik & social links
├── tools.ts                  # Daftar tools & keahlian teknis
├── projects.ts               # Data proyek lintas disiplin
├── experience.ts             # Pengalaman kerja, pendidikan, organisasi & sertifikat
└── i18n.ts                   # Kamus teks bilingual (ID / EN)

public/
├── images/                   # Foto profil & aset pendukung
├── Portfolio/                # Screenshot proyek IT, DesignPortfolio & FotografiPortfolio
├── Dokumentasi/              # Foto dokumentasi kegiatan & lomba
├── Sertifikat/               # File PDF sertifikat
└── resume-id.pdf             # File CV untuk fitur Download CV
```

---

## Menjalankan Proyek Secara Lokal

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Jalankan development server**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Perintah Verifikasi**:
   ```bash
   npm run typecheck   # Cek tipe TypeScript
   npm run lint        # Cek aturan ESLint
   npm run build       # Build produksi Next.js
   ```
