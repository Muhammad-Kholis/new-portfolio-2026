import type { LocalizedText } from "./i18n"

export type GalleryCategory =
  | "gallery"
  | "work"
  | "organization"
  | "competition"

export interface CustomGalleryItem {
  /** Path gambar, misalnya "/Gallery/2026-04-12/foto-1.webp" atau "/images/..." */
  src: string
  caption: LocalizedText
  /** Label tanggal/periode untuk grouping, misalnya "12 Apr 2026", "Apr 2026", atau "2026" */
  period: string
  /** Opsional: tanggal ISO ("YYYY-MM-DD") untuk pengurutan yang lebih presisi */
  date?: string
  /** Kategori filter galeri (default: "gallery") */
  category?: GalleryCategory
  /** Opsional: nama album/kegiatan yang tampil di sebelah tanggal */
  album?: LocalizedText
}

export interface GalleryPhotoRecord {
  src: string
  caption: LocalizedText
  period: string
  sortTime: number
  category: GalleryCategory
  albumTitle?: LocalizedText
  albumHref?: string
}

/**
 * Daftar foto custom untuk halaman /gallery.
 *
 * Catatan:
 * - Semua gambar yang diletakkan di folder `public/Gallery/` otomatis tampil di `/gallery`
 *   (mendukung subfolder tanggal seperti `public/Gallery/2026-04-12 - Nama Album/foto.webp`
 *   atau langsung di `public/Gallery/foto.webp`).
 * - Tambahkan item di array ini jika ingin menambahkan foto dari folder lain
 *   atau menimpa caption/tanggal/kategori dari foto di `public/Gallery/`.
 */
export const customGalleryItems: CustomGalleryItem[] = []
