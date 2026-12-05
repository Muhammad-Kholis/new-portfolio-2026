import fs from "node:fs"
import path from "node:path"

import { activityList, getActivityHref } from "@/data/activity"
import {
  customGalleryItems,
  type GalleryCategory,
  type GalleryPhotoRecord,
} from "@/data/gallery"
import type { LocalizedText } from "@/data/i18n"

const IMAGE_EXTENSIONS = new Set([
  ".webp",
  ".jpg",
  ".jpeg",
  ".png",
  ".avif",
  ".gif",
])

const MONTH_MAP: Record<string, number> = {
  jan: 0,
  january: 0,
  januari: 0,
  feb: 1,
  february: 1,
  februari: 1,
  mar: 2,
  march: 2,
  maret: 2,
  apr: 3,
  april: 3,
  may: 4,
  mei: 4,
  jun: 5,
  june: 5,
  juni: 5,
  jul: 6,
  july: 6,
  juli: 6,
  aug: 7,
  august: 7,
  agu: 7,
  agustus: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  okt: 9,
  oktober: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
  des: 11,
  desember: 11,
}

const MONTH_LABELS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
]

export function getSortTimeFromPeriod(
  period: string,
  explicitDate?: string
): number {
  if (explicitDate) {
    const parsed = Date.parse(explicitDate)
    if (!Number.isNaN(parsed)) return parsed
  }

  // Handle ISO date like "2026-04-12" or "2026-04"
  const isoMatch = period.match(/(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/)
  if (isoMatch) {
    const year = Number(isoMatch[1])
    const month = Math.max(0, Math.min(11, Number(isoMatch[2]) - 1))
    const day = isoMatch[3] ? Number(isoMatch[3]) : 28
    return Date.UTC(year, month, day)
  }

  // For ranges like "Agu 2025 — Jan 2026", use the latest segment
  const segments = period.split(/[—–]/).map((s) => s.trim())
  let latest = 0

  for (const segment of segments) {
    if (/present|sekarang/i.test(segment)) {
      return Date.now()
    }

    const yearMatch = segment.match(/\b(19|20)\d{2}\b/)
    if (!yearMatch) continue
    const year = Number(yearMatch[0])

    let month = 11
    let day = 28

    const dayMonthYear = segment.match(
      /\b(\d{1,2})\s+([a-zA-Z]+)\s+(19|20)\d{2}\b/
    )
    if (dayMonthYear) {
      day = Number(dayMonthYear[1])
      const m = MONTH_MAP[dayMonthYear[2].toLowerCase()]
      if (m !== undefined) month = m
    } else {
      const words = segment.toLowerCase().split(/[\s,/-]+/)
      for (const word of words) {
        if (MONTH_MAP[word] !== undefined) {
          month = MONTH_MAP[word]
          break
        }
      }
    }

    const ts = Date.UTC(year, month, day)
    if (ts > latest) latest = ts
  }

  return latest
}

function formatDateFromParts(year: number, monthIndex: number, day?: number) {
  const monthLabel = MONTH_LABELS_ID[monthIndex] ?? "Jan"
  return day ? `${day} ${monthLabel} ${year}` : `${monthLabel} ${year}`
}

function formatFilenameToCaption(filename: string): string {
  const base = path.basename(filename, path.extname(filename))
  return base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim()
}

function parseFolderMetadata(
  folderName: string,
  fallbackMtime: Date
): {
  period: string
  sortTime: number
  albumTitle?: LocalizedText
} {
  const trimmed = folderName.trim()

  // Pattern 1: "2026-04-12 - Album Name" or "2026-04-12" or "2026-04 - Album Name"
  const isoPrefix = trimmed.match(
    /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?(?:\s*[-–—_]\s*(.+))?$/
  )
  if (isoPrefix) {
    const year = Number(isoPrefix[1])
    const month = Math.max(0, Math.min(11, Number(isoPrefix[2]) - 1))
    const day = isoPrefix[3] ? Number(isoPrefix[3]) : undefined
    const label = isoPrefix[4]?.trim()
    return {
      period: formatDateFromParts(year, month, day),
      sortTime: Date.UTC(year, month, day ?? 28),
      albumTitle: label ? { en: label, id: label } : undefined,
    }
  }

  // Pattern 2: "Agu 2026 - Album Name" or "Agu 2026" or "2026 - Album Name" or "2026"
  const textDatePrefix = trimmed.match(
    /^((?:(?:\d{1,2}\s+)?[a-zA-Z]+\s+)?(?:19|20)\d{2})(?:\s*[-–—]\s*(.+))?$/
  )
  if (textDatePrefix) {
    const periodPart = textDatePrefix[1].trim()
    const sortTime = getSortTimeFromPeriod(periodPart)
    if (sortTime > 0) {
      const label = textDatePrefix[2]?.trim()
      return {
        period: periodPart,
        sortTime,
        albumTitle: label ? { en: label, id: label } : undefined,
      }
    }
  }

  // Fallback: treat folder name as album title and use file modified date
  const period = formatDateFromParts(
    fallbackMtime.getFullYear(),
    fallbackMtime.getMonth()
  )
  return {
    period,
    sortTime: fallbackMtime.getTime(),
    albumTitle: { en: trimmed, id: trimmed },
  }
}

function collectImageFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []

  const results: string[] = []
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) =>
      a.name.localeCompare(b.name, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    )

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectImageFiles(fullPath))
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase()
      if (IMAGE_EXTENSIONS.has(ext)) {
        results.push(fullPath)
      }
    }
  }

  return results
}

export function getFolderAndCustomGalleryPhotos(): GalleryPhotoRecord[] {
  const galleryRoot = path.join(process.cwd(), "public", "Gallery")
  const filePaths = collectImageFiles(galleryRoot)

  const customBySrc = new Map(
    customGalleryItems.map((item) => [item.src, item])
  )
  const usedCustomSrcs = new Set<string>()

  const records: GalleryPhotoRecord[] = []

  for (const fullPath of filePaths) {
    const relativePath = path
      .relative(galleryRoot, fullPath)
      .split(path.sep)
      .join("/")
    const src = `/Gallery/${relativePath}`

    const customOverride = customBySrc.get(src)
    if (customOverride) {
      usedCustomSrcs.add(src)
      records.push({
        src: customOverride.src,
        caption: customOverride.caption,
        period: customOverride.period,
        sortTime: getSortTimeFromPeriod(
          customOverride.period,
          customOverride.date
        ),
        category: customOverride.category ?? "gallery",
        albumTitle: customOverride.album,
      })
      continue
    }

    const stat = fs.statSync(fullPath)
    const parts = relativePath.split("/")
    const filename = parts[parts.length - 1]
    const cleanCaption = formatFilenameToCaption(filename)

    if (parts.length > 1) {
      const topFolder = parts[0]
      const meta = parseFolderMetadata(topFolder, stat.mtime)
      records.push({
        src,
        caption: { en: cleanCaption, id: cleanCaption },
        period: meta.period,
        sortTime: meta.sortTime,
        category: "gallery",
        albumTitle: meta.albumTitle ?? { en: "Gallery", id: "Galeri" },
      })
    } else {
      const period = formatDateFromParts(
        stat.mtime.getFullYear(),
        stat.mtime.getMonth()
      )
      records.push({
        src,
        caption: { en: cleanCaption, id: cleanCaption },
        period,
        sortTime: stat.mtime.getTime(),
        category: "gallery",
        albumTitle: { en: "Gallery", id: "Galeri" },
      })
    }
  }

  // Append custom items whose src is outside public/Gallery or not found on disk
  for (const item of customGalleryItems) {
    if (usedCustomSrcs.has(item.src)) continue
    records.push({
      src: item.src,
      caption: item.caption,
      period: item.period,
      sortTime: getSortTimeFromPeriod(item.period, item.date),
      category: item.category ?? "gallery",
      albumTitle: item.album,
    })
  }

  return records
}

export function getAllGalleryPhotoRecords(): GalleryPhotoRecord[] {
  const folderAndCustom = getFolderAndCustomGalleryPhotos()
  const existingSrcs = new Set(folderAndCustom.map((item) => item.src))

  const activityPhotos: GalleryPhotoRecord[] = []

  for (const activity of activityList) {
    if (!activity.photos || activity.photos.length === 0) continue

    const sortTime = getSortTimeFromPeriod(activity.period)
    const category: GalleryCategory =
      activity.category === "education" ? "gallery" : activity.category
    const albumHref = getActivityHref(activity)

    for (const photo of activity.photos) {
      if (existingSrcs.has(photo.src)) continue
      activityPhotos.push({
        src: photo.src,
        caption: photo.caption,
        period: activity.period,
        sortTime,
        category,
        albumTitle: activity.title,
        albumHref,
      })
    }
  }

  return [...folderAndCustom, ...activityPhotos]
}
