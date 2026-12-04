# Panduan Menyimpan Foto di `public/Gallery`

Semua gambar yang disimpan di dalam folder `public/Gallery/` akan **otomatis terbaca dan tampil** di halaman `/gallery` (Galeri Dokumentasi), digabungkan dengan foto dokumentasi dari aktivitas dan dikelompokkan berdasarkan tanggal.

---

## 1. Format File yang Didukung

- Ekstensi gambar yang dibaca: `.webp`, `.jpg`, `.jpeg`, `.png`, `.avif`, `.gif`
- File atau folder yang diawali tanda titik (`.`), seperti `.gitkeep`, akan diabaikan.
- File non-gambar (termasuk `.md`) tidak akan ikut tampil di galeri.
- **Disarankan menggunakan format `.webp`** agar ukuran file ringan dan loading halaman cepat.

---

## 2. Cara Penamaan Folder (Grouping Tanggal & Album)

Halaman galeri mengelompokkan foto berdasarkan **periode/tanggal** dan mengurutkannya dari yang **terbaru ke terlama**. Gunakan salah satu pola nama subfolder berikut di dalam `public/Gallery/`:

### A. Prefix Tanggal ISO (Direkomendasikan)
Paling akurat untuk pengurutan dan pengelompokan otomatis:

- `YYYY-MM-DD - Nama Album`  
  Contoh: `public/Gallery/2026-04-12 - Kunjungan Industri/`  
  → Tanggal: **12 Apr 2026** | Album: **Kunjungan Industri**
- `YYYY-MM - Nama Album`  
  Contoh: `public/Gallery/2026-04 - Workshop Next.js/`  
  → Tanggal: **Apr 2026** | Album: **Workshop Next.js**
- `YYYY-MM-DD` atau `YYYY-MM` (tanpa nama album)  
  Contoh: `public/Gallery/2026-04-12/`  
  → Tanggal: **12 Apr 2026**

*(Pemisah antara tanggal dan nama album bisa menggunakan `-`, `–`, `—`, atau `_`)*

### B. Prefix Teks Bulan / Tahun
- `Bulan YYYY - Nama Album` atau `DD Bulan YYYY - Nama Album`  
  Contoh: `public/Gallery/Agu 2026 - Tech Meetup/`  
  → Tanggal: **Agu 2026** | Album: **Tech Meetup**
- `YYYY - Nama Album` atau `YYYY`  
  Contoh: `public/Gallery/2026 - Dokumentasi Proyek/`  
  → Tanggal: **2026** | Album: **Dokumentasi Proyek**

*(Mendukung nama bulan dalam Bahasa Indonesia maupun Bahasa Inggris, seperti `Jan`, `Feb`, `Mar`, `Apr`, `Mei`/`May`, `Jun`, `Jul`, `Agu`/`Aug`, `Sep`, `Okt`/`Oct`, `Nov`, `Des`/`Dec`)*

### C. Folder Tanpa Tanggal / File Langsung di `public/Gallery/`
- **Subfolder tanpa tanggal**, misal `public/Gallery/Street Photography/foto.webp`  
  → Nama folder dipakai sebagai nama album, sedangkan tanggal diambil otomatis dari **waktu modifikasi file (`mtime`)** dalam format `Bulan Tahun` (misal `Des 2026`).
- **File langsung di root `public/Gallery/`**, misal `public/Gallery/foto.webp`  
  → Album default menjadi **Galeri**, dan tanggal diambil otomatis dari **waktu modifikasi file (`mtime`)**.

---

## 3. Cara Penamaan File (Caption Otomatis)

Nama file otomatis diubah menjadi caption foto:
- Ekstensi file dihapus.
- Tanda hubung (`-`) dan garis bawah (`_`) diubah menjadi spasi.

Contoh:
- `presentasi-proyek-akhir.webp` → caption: **`presentasi proyek akhir`**
- `tim_hackathon_2026.jpg` → caption: **`tim hackathon 2026`**

---

## 4. Kustomisasi Lanjutan (Opsional)

Jika ingin mengatur **caption bilingual (ID/EN)**, mengubah **kategori filter** (`gallery`, `work`, `organization`, `competition`), atau menambahkan foto dari folder lain di luar `public/Gallery/`, edit array `customGalleryItems` di file [`data/gallery.ts`](../../data/gallery.ts):

```ts
export const customGalleryItems: CustomGalleryItem[] = [
  {
    src: "/Gallery/2026-04-12 - Kunjungan Industri/foto-1.webp",
    caption: {
      en: "Team discussion during industry visit",
      id: "Diskusi tim saat kunjungan industri",
    },
    period: "12 Apr 2026",
    date: "2026-04-12",
    category: "work", // "gallery" | "work" | "organization" | "competition"
    album: {
      en: "Industry Visit",
      id: "Kunjungan Industri",
    },
  },
]
```

> **Catatan:** Jika `src` pada `customGalleryItems` sama dengan path file di `public/Gallery/`, data dari `customGalleryItems` akan menimpa metadata otomatisnya tanpa membuat foto tampil ganda.
