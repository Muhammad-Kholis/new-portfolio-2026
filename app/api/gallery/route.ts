import { NextResponse } from "next/server"

import { getAllGalleryPhotoRecords } from "@/lib/gallery-fs"
import type { LocalizedText } from "@/data/i18n"

export interface GallerySearchAlbum {
  key: string
  period: string
  sortTime: number
  category: string
  albumTitle: LocalizedText
  albumHref?: string
  count: number
  coverSrc: string
  captions: string[]
}

export async function GET() {
  const photos = getAllGalleryPhotoRecords()
  const map = new Map<string, GallerySearchAlbum>()

  for (const photo of photos) {
    const titleEn = photo.albumTitle?.en ?? photo.period
    const key = `${photo.period}::${titleEn}`
    let entry = map.get(key)
    if (!entry) {
      entry = {
        key,
        period: photo.period,
        sortTime: photo.sortTime,
        category: photo.category,
        albumTitle: photo.albumTitle ?? { en: photo.period, id: photo.period },
        albumHref: photo.albumHref,
        count: 0,
        coverSrc: photo.src,
        captions: [],
      }
      map.set(key, entry)
    }
    if (photo.sortTime > entry.sortTime) {
      entry.sortTime = photo.sortTime
    }
    entry.count += 1
    if (entry.captions.length < 12) {
      if (photo.caption.en) entry.captions.push(photo.caption.en)
      if (photo.caption.id && photo.caption.id !== photo.caption.en) {
        entry.captions.push(photo.caption.id)
      }
    }
  }

  const albums = Array.from(map.values()).sort(
    (a, b) => b.sortTime - a.sortTime
  )

  return NextResponse.json({ albums })
}
