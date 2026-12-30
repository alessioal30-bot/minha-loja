"use client"

import { useEffect, useRef, useState } from "react"

const images: { src: string, alt: string, fit: string, offer?: string }[] = [
  { src: "/images/carousel/basica-vinho.webp", alt: "Camiseta básica vinho Schalk", fit: "contain" },
  { src: "/images/am-shopping/oferta-branca.png", alt: "3 básicas Schalk por R$ 149,90", fit: "contain", offer: "3 básicas Schalk por R$ 149,90" },
  { src: "/images/am-shopping/oferta-premium.png", alt: "2 camisetas premium Schalk por R$ 150,00", fit: "contain", offer: "2 camisetas premium Schalk por R$ 150,00" },
  { src: "/images/carousel/basica-amarela.webp", alt: "Camiseta básica amarela Schalk", fit: "contain" },
  { src: "/images/carousel/crosby-preta.webp", alt: "Camiseta básica preta Crosby", fit: "contain" },
  { src: "/images/carousel/crosby-coral.webp", alt: "Camiseta feminina coral Crosby", fit: "contain" },
  { src: "/images/am-shopping/oferta-combinadas.png", alt: "3 básicas Schalk e Crosby por R$ 149,90", fit: "contain", offer: "3 básicas Schalk e Crosby por R$ 149,90" },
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
  const motion = useRef<Animation | null>(null)
  const touch = useRef<number | null>(null)
  const step = 3000

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const animation = track.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: images.length * step, iterations: Infinity, easing: "linear" }
    )
    motion.current = animation
    return () => animation.cancel()
  }, [])

  useEffect(() => {
    if (paused) motion.current?.pause()
    else motion.current?.play()
  }, [paused])

  const move = (direction: "left" | "right") => {
    const animation = motion.current
    if (!animation) return
    const duration = images.length * step
    const offset = direction === "right" ? step : -step
    animation.currentTime = (Number(animation.currentTime) + offset + duration) % duration
  }

  return (
    <section id="ofertas" className="scroll-mt-44 w-full bg-white py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-wrap gap-3 items-center justify-between mb-6">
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

        <div className="overflow-hidden"
          onTouchStart={event => { touch.current = event.touches[0].clientX }}
          onTouchEnd={event => {
            if (touch.current === null) return
            const delta = event.changedTouches[0].clientX - touch.current
            if (Math.abs(delta) > 45) move(delta < 0 ? "right" : "left")
            touch.current = null
          }}>
          <div ref={trackRef} className="flex w-max">
            {[0, 1].map(copy => (
              <div key={copy} aria-hidden={copy === 1} className="flex gap-6 pr-6">
                {images.map((item, index) => {
                  const picture = (
                    <img src={item.src} alt={item.alt} draggable={false}
                      className={item.fit === "contain" ? "h-full w-full object-contain" : "h-full w-full object-cover"}
                      loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                  )
                  return (
                    <div key={item.src} className="aspect-square w-[72vw] max-w-[280px] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[42vw] md:w-[28vw] lg:w-[22vw] xl:w-[20vw]">
                      {item.offer ? (
                        <a href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá! Quero consultar a oferta de " + item.offer)}
                          className="block h-full" tabIndex={copy ? -1 : 0}
                          onFocus={event => {
                            if (!copy && event.currentTarget.matches(":focus-visible") && motion.current) {
                              if (trackRef.current?.parentElement) trackRef.current.parentElement.scrollLeft = 0
                              motion.current.currentTime = index * step
                            }
                          }}
                          target="_blank" rel="noopener noreferrer">{picture}</a>
                      ) : picture}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
