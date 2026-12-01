"use client"

import * as React from "react"
import Image from "next/image"
import { IconX, IconZoomIn } from "@tabler/icons-react"

import type { LocalizedText } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"

interface GalleryItem {
  src: string
  caption: LocalizedText
}

export function LightboxGallery({ items }: { items: GalleryItem[] }) {
  const { t } = useLanguage()
  const [selected, setSelected] = React.useState<GalleryItem | null>(null)

  React.useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selected])

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setSelected(item)}
            className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-colors hover:border-foreground/30"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <Image
                src={item.src}
                alt={t(item.caption)}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex size-7 items-center justify-center rounded-md bg-background/85 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                <IconZoomIn className="size-4" stroke={1.75} />
              </span>
            </div>
            <p className="px-3.5 py-2.5 text-xs text-muted-foreground">
              {t(item.caption)}
            </p>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm hover:bg-background"
            >
              <IconX className="size-4" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-muted">
              <Image
                src={selected.src}
                alt={t(selected.caption)}
                fill
                className="object-contain"
              />
            </div>
            <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              {t(selected.caption)}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
