"use client"

import type { HttpTypes } from "@medusajs/types"
import { useEffect, useRef, useState } from "react"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
  thumbnail?: string | null
}

export default function ImageGallery({ images, thumbnail }: ImageGalleryProps) {
  const urls = Array.from(new Set((images ?? []).map(image => image?.url).filter(Boolean)))
  return <Gallery key={JSON.stringify([urls, thumbnail])} urls={urls} thumbnail={thumbnail} />
}

function Gallery({ urls, thumbnail }: { urls: string[], thumbnail?: string | null }) {
  const [failed, setFailed] = useState<string[]>([])
  const [position, setPosition] = useState(0)
  const start = useRef<[number, number] | null>(null)
  const strip = useRef<HTMLDivElement>(null)
  const photos = urls.filter(src => !failed.includes(src))
  if (!photos.length && thumbnail && !failed.includes(thumbnail)) photos.push(thumbnail)
  const count = photos.length
  const index = Math.min(position, count - 1)
  const move = (delta: number) => setPosition((index + delta + count) % count)

  useEffect(() => {
    const row = strip.current
    const selected = row?.children[index] as HTMLElement | undefined
    if (row && selected) row.scrollLeft = selected.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2
  }, [index, count])

  if (!count) return <p className="rounded-xl bg-slate-50 p-8 text-center text-slate-600">Foto indisponível</p>

  return (
    <section aria-label="Fotos do produto" className="min-w-0 small:mx-16" style={{ contain: "inline-size" }}
      onKeyDown={event => {
        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return
        event.preventDefault()
        move(event.key === "ArrowLeft" ? -1 : 1)
      }}>
      <div className="relative aspect-[29/34] overflow-hidden rounded-xl bg-slate-50"
        style={{ touchAction: "pan-y pinch-zoom" }}
        onTouchStart={event => {
          const point = event.touches[0]
          start.current = event.touches.length === 1 ? [point.clientX, point.clientY] : null
        }}
        onTouchCancel={() => { start.current = null }}
        onTouchEnd={event => {
          const origin = start.current
          start.current = null
          if (!origin || count < 2 || event.touches.length) return
          const point = event.changedTouches[0]
          const dx = point.clientX - origin[0]
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(point.clientY - origin[1])) move(dx < 0 ? 1 : -1)
        }}>
        <img key={photos[index]} src={photos[index]} alt={"Foto do produto " + (index + 1)}
          fetchPriority="high" draggable={false} className="absolute inset-0 h-full w-full object-contain"
          onError={() => setFailed(old => [...old, photos[index]])} />
        {count > 1 && <>
          {[-1, 1].map(delta => (
            <button key={delta} type="button" aria-label={delta < 0 ? "Foto anterior" : "Próxima foto"}
              onClick={() => move(delta)}
              className={"absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#071d49] shadow-md hover:bg-sky-100 " + (delta < 0 ? "left-2" : "right-2")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d={delta < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          ))}
          <span aria-live="polite" className="absolute bottom-3 right-3 rounded-full bg-[#071d49] px-3 py-1 text-xs text-white">{index + 1} / {count}</span>
        </>}
      </div>
      {count > 1 && <div ref={strip} className="relative mt-3 flex gap-2 overflow-x-auto pb-2">
        {photos.map((src, i) => (
          <button key={src} type="button" aria-label={"Ver foto " + (i + 1)} aria-pressed={i === index}
            onClick={() => setPosition(i)} className={"h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 " + (i === index ? "border-blue-700" : "border-slate-200")}>
            <img src={src} loading="lazy" alt="" className="h-full w-full object-contain" />
          </button>
        ))}
      </div>}
    </section>
  )
}
