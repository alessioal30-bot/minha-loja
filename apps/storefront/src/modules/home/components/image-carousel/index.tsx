"use client"

import { useEffect, useRef, useState } from "react"

const images = [
  { src: "/images/carousel/basica-vinho.webp", alt: "Camiseta básica vinho Schalk", fit: "contain" },
  { src: "/images/carousel/basica-branca.webp", alt: "Camiseta básica branca Schalk", fit: "contain" },
  { src: "/images/carousel/basica-amarela.webp", alt: "Camiseta básica amarela Schalk", fit: "contain" },
  { src: "/images/carousel/crosby-preta.webp", alt: "Camiseta básica preta Crosby", fit: "contain" },
  { src: "/images/carousel/crosby-coral.webp", alt: "Camiseta feminina coral Crosby", fit: "contain" },
  { src: "/images/carousel/montagem-modelos.webp", alt: "Modelos de camisetas básicas Schalk e Crosby", fit: "contain" },
  ...Array.from({ length: 10 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0")
    return {
      src: `/images/carousel/look_local_${number}_3_quadrado_loja.webp`,
      alt: `Novidade de moda ${index + 1}`,
      fit: "cover" as const,
    }
  }),
]

export default function ImageCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" }
    )
    observer.observe(track)

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotionPreference = () => setReducedMotion(motionQuery.matches)
    const updatePageVisibility = () =>
      setPageVisible(document.visibilityState === "visible")

    updateMotionPreference()
    updatePageVisibility()
    motionQuery.addEventListener("change", updateMotionPreference)
    document.addEventListener("visibilitychange", updatePageVisibility)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener("change", updateMotionPreference)
      document.removeEventListener("visibilitychange", updatePageVisibility)
    }
  }, [])

  useEffect(() => {
    if (paused || !inView || !pageVisible || reducedMotion) return

    const interval = setInterval(() => {
      const track = trackRef.current
      if (!track) return

      const firstCard = track.querySelector<HTMLElement>("[data-carousel-card]")
      if (!firstCard) return

      const gap = 24
      const distance = firstCard.offsetWidth + gap

      if (
        track.scrollLeft + track.clientWidth >=
        track.scrollWidth - distance
      ) {
        track.scrollTo({
          left: 0,
          behavior: "smooth",
        })
      } else {
        track.scrollBy({
          left: distance,
          behavior: "smooth",
        })
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [paused, inView, pageVisible, reducedMotion])

  const move = (direction: "left" | "right") => {
    const track = trackRef.current
    if (!track) return

    const firstCard = track.querySelector<HTMLElement>("[data-carousel-card]")
    if (!firstCard) return

    const gap = 24
    const distance = firstCard.offsetWidth + gap

    track.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    })
  }

  return (
    <section className="w-full bg-white py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1D4ED8]">
              Seleção especial
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-[#0A192F]">
              Confira nossas novidades
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => move("left")}
              aria-label="Anterior"
              className="w-10 h-10 rounded-full border border-neutral-200 bg-white text-[#0A192F] hover:bg-neutral-100 transition"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() => move("right")}
              aria-label="Próximo"
              className="w-10 h-10 rounded-full border border-neutral-200 bg-white text-[#0A192F] hover:bg-neutral-100 transition"
            >
              →
            </button>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
              className="rounded-full border border-neutral-200 px-3 text-xs text-[#0A192F] hover:bg-neutral-100"
            >
              {paused ? "Retomar" : "Pausar"}
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {images.map((image, index) => {
            const item = typeof image === "string"
              ? { src: image, alt: `Produto em destaque ${index + 1}`, fit: "cover" }
              : image
            return (
            <div
              key={item.src}
              data-carousel-card
              className="shrink-0 snap-start w-[72vw] sm:w-[42vw] md:w-[28vw] lg:w-[22vw] xl:w-[20vw] aspect-square overflow-hidden rounded-xl bg-neutral-100"
            >
              <img
                src={item.src}
                alt={item.alt}
                className={`w-full h-full ${item.fit === "contain" ? "object-contain" : "object-cover"}`}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
          )})}
        </div>
      </div>
    </section>
  )
}
