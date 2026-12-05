"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export interface TimelineScrubberItem {
  id: string
  label: string
  sublabel?: string
}

interface TimelineScrubberProps {
  items: TimelineScrubberItem[]
  getElement: (id: string) => HTMLElement | null
  /** Offset in px from top of viewport when scrolling to a section (e.g. sticky navbar height). */
  scrollOffset?: number
  ariaLabel?: string
}

interface MeasuredMarker extends TimelineScrubberItem {
  top: number
  ratio: number
  yearLabel: string | null
  showYearLabel: boolean
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function extractYearLabel(period: string): string | null {
  if (/present|sekarang/i.test(period)) {
    return new Date().getFullYear().toString()
  }
  const matches = period.match(/\b(19|20)\d{2}\b/g)
  if (!matches || matches.length === 0) return null
  return matches[matches.length - 1]
}

export function TimelineScrubber({
  items,
  getElement,
  scrollOffset = 84,
  ariaLabel = "Timeline scrollbar",
}: TimelineScrubberProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const scrollTimerRef = useRef<number | null>(null)
  const dragPointerIdRef = useRef<number | null>(null)
  const dragStartYRef = useRef<number>(0)
  const didDragRef = useRef<boolean>(false)

  const [markers, setMarkers] = useState<MeasuredMarker[]>([])
  const [maxScroll, setMaxScroll] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)
  const [hoverRatio, setHoverRatio] = useState<number | null>(null)

  const measure = useCallback(() => {
    if (typeof window === "undefined") return
    const nextMaxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    )
    setMaxScroll(nextMaxScroll)
    setScrollY(window.scrollY)

    if (nextMaxScroll < 160 || items.length < 2) {
      setMarkers([])
      return
    }

    const rawMeasured: {
      item: TimelineScrubberItem
      top: number
      ratio: number
      yearLabel: string | null
    }[] = []

    for (const item of items) {
      const el = getElement(item.id)
      if (!el) continue
      const rect = el.getBoundingClientRect()
      const top = rect.top + window.scrollY
      const ratio = clamp((top - scrollOffset) / nextMaxScroll, 0, 1)
      rawMeasured.push({
        item,
        top,
        ratio,
        yearLabel: extractYearLabel(item.label),
      })
    }

    let lastShownYear: string | null = null
    let lastShownYearRatio = -1

    const finalMarkers: MeasuredMarker[] = rawMeasured.map((entry) => {
      let showYearLabel = false
      if (
        entry.yearLabel &&
        entry.yearLabel !== lastShownYear &&
        entry.ratio - lastShownYearRatio >= 0.065
      ) {
        showYearLabel = true
        lastShownYear = entry.yearLabel
        lastShownYearRatio = entry.ratio
      }

      return {
        ...entry.item,
        top: entry.top,
        ratio: entry.ratio,
        yearLabel: entry.yearLabel,
        showYearLabel,
      }
    })

    setMarkers(finalMarkers)
  }, [items, getElement, scrollOffset])

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      measure()
    })

    const resizeObserver = new ResizeObserver(() => {
      measure()
    })
    resizeObserver.observe(document.body)
    window.addEventListener("resize", measure, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [measure])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      setIsScrolling(true)
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current)
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false)
      }, 1200)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current)
      }
    }
  }, [])

  const scrollRatio = useMemo(() => {
    if (maxScroll <= 0) return 0
    return clamp(scrollY / maxScroll, 0, 1)
  }, [scrollY, maxScroll])

  const findMarkerAtScroll = useCallback(
    (targetScrollY: number): number => {
      if (markers.length === 0) return 0
      let activeIdx = 0
      for (let i = 0; i < markers.length; i++) {
        if (markers[i].top - scrollOffset - 48 <= targetScrollY) {
          activeIdx = i
        } else {
          break
        }
      }
      return activeIdx
    },
    [markers, scrollOffset]
  )

  const activeIndex = useMemo(
    () => findMarkerAtScroll(scrollY),
    [findMarkerAtScroll, scrollY]
  )

  const hoveredIndex = useMemo(() => {
    if (hoverRatio === null || markers.length === 0) return null
    let nearestIdx = 0
    let minDiff = Infinity
    for (let i = 0; i < markers.length; i++) {
      const diff = Math.abs(markers[i].ratio - hoverRatio)
      if (diff < minDiff) {
        minDiff = diff
        nearestIdx = i
      }
    }
    return nearestIdx
  }, [hoverRatio, markers])

  const getRatioFromClientY = useCallback((clientY: number) => {
    const track = trackRef.current
    if (!track) return 0
    const rect = track.getBoundingClientRect()
    if (rect.height <= 0) return 0
    return clamp((clientY - rect.top) / rect.height, 0, 1)
  }, [])

  const scrollToRatio = useCallback(
    (ratio: number, behavior: ScrollBehavior = "instant") => {
      if (maxScroll <= 0) return
      window.scrollTo({
        top: ratio * maxScroll,
        behavior,
      })
    },
    [maxScroll]
  )

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return
    e.preventDefault()
    dragPointerIdRef.current = e.pointerId
    dragStartYRef.current = e.clientY
    didDragRef.current = false
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
    const ratio = getRatioFromClientY(e.clientY)
    setHoverRatio(ratio)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ratio = getRatioFromClientY(e.clientY)
    setHoverRatio(ratio)
    if (isDragging && dragPointerIdRef.current === e.pointerId) {
      if (Math.abs(e.clientY - dragStartYRef.current) > 3) {
        didDragRef.current = true
      }
      if (didDragRef.current) {
        scrollToRatio(ratio, "instant")
      }
    }
  }

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragPointerIdRef.current === e.pointerId) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
      if (e.type === "pointerup" && !didDragRef.current) {
        const ratio = getRatioFromClientY(e.clientY)
        const nearest = hoveredIndex !== null ? markers[hoveredIndex] : null
        if (nearest && Math.abs(nearest.ratio - ratio) < 0.04) {
          window.scrollTo({
            top: Math.max(0, nearest.top - scrollOffset),
            behavior: "smooth",
          })
        } else {
          scrollToRatio(ratio, "smooth")
        }
      }
      dragPointerIdRef.current = null
      didDragRef.current = false
      setIsDragging(false)
    }
  }

  if (markers.length < 2 || maxScroll < 160) {
    return null
  }

  const showFloatingLabel = isDragging || isHovered || isScrolling
  const displayIndex =
    !isDragging && isHovered && hoveredIndex !== null
      ? hoveredIndex
      : activeIndex
  const displayMarker = markers[displayIndex]
  const thumbRatio = isDragging && hoverRatio !== null ? hoverRatio : scrollRatio
  const pillRatio =
    !isDragging && isHovered && hoverRatio !== null
      ? markers[hoveredIndex ?? activeIndex]?.ratio ?? hoverRatio
      : thumbRatio

  return (
    <aside
      aria-label={ariaLabel}
      className="pointer-events-none fixed top-24 right-1.5 bottom-24 z-30 flex items-center select-none sm:right-3 md:bottom-10"
    >
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollRatio * 100)}
        aria-valuetext={displayMarker?.label}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => {
          setIsHovered(false)
          if (!isDragging) setHoverRatio(null)
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "PageDown") {
            e.preventDefault()
            const next = markers[Math.min(markers.length - 1, activeIndex + 1)]
            if (next) {
              window.scrollTo({
                top: Math.max(0, next.top - scrollOffset),
                behavior: "smooth",
              })
            }
          } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            e.preventDefault()
            const prev = markers[Math.max(0, activeIndex - 1)]
            if (prev) {
              window.scrollTo({
                top: Math.max(0, prev.top - scrollOffset),
                behavior: "smooth",
              })
            }
          }
        }}
        className="pointer-events-auto relative flex h-full w-7 touch-none items-center justify-center focus:outline-none sm:w-8"
      >
        {/* Vertical Track Rail */}
        <div
          aria-hidden="true"
          className={cn(
            "h-full w-0.5 rounded-full transition-colors duration-200",
            isHovered || isDragging ? "bg-border" : "bg-border/55"
          )}
        />

        {/* Month / Year Dots */}
        {markers.map((marker, idx) => {
          const isActive = idx === activeIndex
          const isDotHovered = hoveredIndex === idx && isHovered
          const emphasized = isActive || isDotHovered

          return (
            <button
              key={marker.id}
              type="button"
              tabIndex={-1}
              aria-label={marker.label}
              style={{ top: `${marker.ratio * 100}%` }}
              className="group/dot absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center p-1.5 focus:outline-none"
            >
              {/* Subtle Year Label on the left of major year transitions */}
              {marker.showYearLabel && marker.yearLabel && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute right-5 hidden font-mono text-[10px] font-medium transition-opacity duration-200 sm:inline-block",
                    isHovered || isDragging
                      ? "text-muted-foreground opacity-90"
                      : "text-muted-foreground/60 opacity-70"
                  )}
                >
                  {marker.yearLabel}
                </span>
              )}

              <span
                className={cn(
                  "block rounded-full transition-all duration-150",
                  emphasized
                    ? "size-2.5 bg-foreground ring-4 ring-foreground/15"
                    : marker.showYearLabel
                      ? "size-2 bg-muted-foreground/70 group-hover/dot:scale-125 group-hover/dot:bg-foreground"
                      : "size-1.5 bg-muted-foreground/45 group-hover/dot:scale-125 group-hover/dot:bg-foreground"
                )}
              />
            </button>
          )
        })}

        {/* Active Scrubber Thumb */}
        <div
          aria-hidden="true"
          style={{ top: `${thumbRatio * 100}%` }}
          className={cn(
            "pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150",
            isDragging || isHovered
              ? "flex h-6 w-2.5 flex-col items-center justify-center gap-0.5 bg-foreground shadow-sm"
              : "size-2 bg-foreground/80 opacity-0"
          )}
        >
          {(isDragging || isHovered) && (
            <>
              <span className="h-px w-1 rounded-full bg-background/80" />
              <span className="h-px w-1 rounded-full bg-background/80" />
            </>
          )}
        </div>

        {/* Floating Time Pill (Google Photos style) */}
        {displayMarker && (
          <div
            aria-hidden="true"
            style={{ top: `${clamp(pillRatio * 100, 4, 96)}%` }}
            className={cn(
              "pointer-events-none absolute right-9 -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-popover/95 px-3 py-1.5 shadow-lg backdrop-blur-md transition-opacity duration-200 sm:right-10",
              showFloatingLabel ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold tracking-tight text-popover-foreground">
                {displayMarker.label}
              </span>
              {displayMarker.sublabel && (
                <span className="hidden text-[11px] text-muted-foreground sm:inline">
                  • {displayMarker.sublabel}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
