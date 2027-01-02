"use client"

import * as React from "react"
import Image from "next/image"
import {
  IconChevronLeft,
  IconChevronRight,
  IconRotateClockwise,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react"

import type { LocalizedText } from "@/data/i18n"
import { useLanguage } from "@/components/language-provider"

export interface GalleryItem {
  src: string
  caption: LocalizedText
}

export function LightboxModal({
  items,
  selectedIndex,
  onSelectIndex,
  onClose,
}: {
  items: GalleryItem[]
  selectedIndex: number | null
  onSelectIndex: (index: number | null) => void
  onClose: () => void
}) {
  const { t } = useLanguage()
  const [zoomState, setZoomState] = React.useState<{
    index: number | null
    value: number
  }>({ index: null, value: 1 })

  const zoom = zoomState.index === selectedIndex ? zoomState.value : 1
  const setZoom = React.useCallback(
    (updater: number | ((prev: number) => number)) => {
      setZoomState((prev) => {
        const current = prev.index === selectedIndex ? prev.value : 1
        const next = typeof updater === "function" ? updater(current) : updater
        return { index: selectedIndex, value: next }
      })
    },
    [selectedIndex]
  )

  const selected = selectedIndex !== null ? items[selectedIndex] : null
  const isOpen = selectedIndex !== null

  const onCloseRef = React.useRef(onClose)
  React.useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const pushedHistoryRef = React.useRef(false)
  const closedViaPopstateRef = React.useRef(false)

  React.useEffect(() => {
    if (!isOpen) return

    closedViaPopstateRef.current = false
    pushedHistoryRef.current = true
    window.history.pushState(
      { ...(window.history.state ?? {}), __lightboxOpen: true },
      ""
    )

    const handlePopState = () => {
      if (!pushedHistoryRef.current) return
      pushedHistoryRef.current = false
      closedViaPopstateRef.current = true
      onCloseRef.current()
    }

    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("popstate", handlePopState)
      if (
        pushedHistoryRef.current &&
        !closedViaPopstateRef.current &&
        window.history.state?.__lightboxOpen
      ) {
        pushedHistoryRef.current = false
        window.history.back()
      } else {
        pushedHistoryRef.current = false
      }
    }
  }, [isOpen])

  const zoomIn = React.useCallback(
    () => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2)))),
    [setZoom]
  )
  const zoomOut = React.useCallback(
    () => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2)))),
    [setZoom]
  )
  const resetZoom = React.useCallback(() => setZoom(1), [setZoom])

  React.useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "+" || e.key === "=") zoomIn()
      else if (e.key === "-") zoomOut()
      else if (e.key === "0") resetZoom()
      else if (e.key === "ArrowRight" && items.length > 1) {
        onSelectIndex((selectedIndex + 1) % items.length)
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        onSelectIndex((selectedIndex - 1 + items.length) % items.length)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedIndex, items.length, onClose, onSelectIndex, zoomIn, zoomOut, resetZoom])

  if (!selected) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-4 py-2.5">
          <p className="truncate text-xs font-medium text-foreground">
            {t(selected.caption)}
          </p>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={zoomOut}
              aria-label="Zoom out"
              title="Zoom out (-)"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
            >
              <IconZoomOut className="size-4" stroke={1.75} />
            </button>
            <span className="min-w-[46px] text-center font-mono text-xs text-muted-foreground">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={zoomIn}
              aria-label="Zoom in"
              title="Zoom in (+)"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
            >
              <IconZoomIn className="size-4" stroke={1.75} />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom"
              title="Reset (0)"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
            >
              <IconRotateClockwise className="size-4" stroke={1.75} />
            </button>
            <span className="mx-1 h-4 w-px bg-border" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
            >
              <IconX className="size-4" stroke={1.75} />
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto bg-muted/30 p-4">
          <div className="flex min-h-[55vh] items-center justify-center">
            <img
              src={selected.src}
              alt={t(selected.caption)}
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "center center",
              }}
              onClick={() => (zoom === 1 ? zoomIn() : resetZoom())}
              className="max-h-[72vh] w-auto cursor-zoom-in rounded-md object-contain transition-transform duration-150"
            />
          </div>
        </div>

        {items.length > 1 && (
          <div className="flex items-center justify-between border-t border-border bg-card px-4 py-2 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() =>
                onSelectIndex(
                  ((selectedIndex ?? 0) - 1 + items.length) % items.length
                )
              }
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-muted hover:text-foreground"
            >
              <IconChevronLeft className="size-4" />
              <span>Prev</span>
            </button>
            <span className="font-mono text-[11px]">
              {(selectedIndex ?? 0) + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() =>
                onSelectIndex(((selectedIndex ?? 0) + 1) % items.length)
              }
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-muted hover:text-foreground"
            >
              <span>Next</span>
              <IconChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function LightboxGallery({
  items,
  contain = false,
  feed = false,
  carousel = false,
  columns = 2,
}: {
  items: GalleryItem[]
  contain?: boolean
  feed?: boolean
  carousel?: boolean
  columns?: 2 | 3 | 4
}) {
  const { t } = useLanguage()
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = React.useState(false)
  const [canScrollRight, setCanScrollRight] = React.useState(false)

  const updateScrollButtons = React.useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  React.useEffect(() => {
    if (!carousel) return
    updateScrollButtons()
    window.addEventListener("resize", updateScrollButtons)
    return () => window.removeEventListener("resize", updateScrollButtons)
  }, [carousel, items.length, updateScrollButtons])

  const scrollByAmount = React.useCallback((direction: -1 | 1) => {
    const el = scrollRef.current
    if (!el) return
    const step = Math.max(280, Math.round(el.clientWidth * 0.7))
    el.scrollBy({ left: direction * step, behavior: "smooth" })
  }, [])

  return (
    <>
      {carousel ? (
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={t(item.caption)}
                title={t(item.caption)}
                className="group relative shrink-0 overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-all hover:border-foreground/30 focus:outline-none"
              >
                <Image
                  src={item.src}
                  alt={t(item.caption)}
                  width={1200}
                  height={800}
                  sizes="(max-width: 640px) 85vw, 640px"
                  className="h-[320px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-[380px]"
                />
                <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex size-7 items-center justify-center rounded-md bg-background/85 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <IconZoomIn className="size-4" stroke={1.75} />
                </span>
              </button>
            ))}
          </div>

          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Previous screenshots"
              className="absolute top-1/2 left-2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-md backdrop-blur-xs transition-colors hover:bg-background"
            >
              <IconChevronLeft className="size-5" stroke={1.75} />
            </button>
          )}

          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Next screenshots"
              className="absolute top-1/2 right-2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-md backdrop-blur-xs transition-colors hover:bg-background"
            >
              <IconChevronRight className="size-5" stroke={1.75} />
            </button>
          )}
        </div>
      ) : feed ? (
        <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-xl border border-border bg-border sm:gap-1.5">
          {items.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={t(item.caption)}
              className="group relative aspect-square w-full overflow-hidden bg-muted/40 focus:outline-none"
            >
              <Image
                src={item.src}
                alt={t(item.caption)}
                fill
                sizes="(max-width: 640px) 33vw, 280px"
                className={
                  contain
                    ? "object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    : "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                }
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/25">
                <IconZoomIn
                  className="size-5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  stroke={1.75}
                />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div
          className={
            columns === 4
              ? "grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4"
              : columns === 3
                ? "grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3"
                : "grid grid-cols-1 gap-4 sm:grid-cols-2"
          }
        >
          {items.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-colors hover:border-foreground/30"
            >
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-muted/40 p-2">
                <Image
                  src={item.src}
                  alt={t(item.caption)}
                  fill
                  sizes={
                    columns === 4
                      ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      : columns === 3
                        ? "(max-width: 640px) 50vw, 33vw"
                        : "(max-width: 640px) 100vw, 50vw"
                  }
                  className={
                    contain
                      ? "object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      : "object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  }
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex size-7 items-center justify-center rounded-md bg-background/85 text-foreground opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <IconZoomIn className="size-4" stroke={1.75} />
                </span>
              </div>
              <p className="border-t border-border px-2.5 py-2 text-[11px] text-muted-foreground sm:px-3.5 sm:py-2.5 sm:text-xs">
                {t(item.caption)}
              </p>
            </button>
          ))}
        </div>
      )}

      <LightboxModal
        items={items}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </>
  )
}
