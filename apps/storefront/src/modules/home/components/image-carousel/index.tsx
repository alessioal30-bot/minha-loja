"use client"

import Link from "@modules/common/components/localized-client-link"
import { useEffect, useRef, useState } from "react"

const unit = "R$ 89,00"
const combo = "R$ 150,00"
const campaigns = [
  ["carousel/basica-vinho.webp", "Schalk", "Básica vinho"],
  ["am-shopping/oferta-branca.png", "Schalk", "Básica branca"],
  ["am-shopping/oferta-premium.png", "Schalk", "T-shirt Premium"],
  ["carousel/basica-amarela.webp", "Schalk", "Básica amarela"],
  ["carousel/crosby-preta.webp", "Crosby", "Básica preta"],
  ["carousel/crosby-coral.webp", "Crosby", "Básica coral"],
  ["am-shopping/oferta-combinadas.png", "Schalk e Crosby", "Combine cores e marcas"],
].map(([path, brand, title]) => {
  const pack = path.includes("premium") ? "2 T-shirts Premium" : "3 básicas"
  const offer = pack + " " + brand + " por " + combo + " ou " + unit + " a unidade"
  return { src: "/images/" + path, alt: title + " · " + offer, offer, pack, brand }
})

type Card = { src: string, alt: string, offer?: string, pack?: string, brand?: string }

function Campaign({ item }: { item: Card }) {
  const group = item.src.includes("combinadas")
  const premium = item.src.includes("premium")
  const coral = item.src.includes("coral")
  const wide = group || coral
  const accent = premium ? "#ffdc57" : "#9ee0ff"
  return (
    <span className="relative block h-full overflow-hidden text-white" style={{ containerType: "inline-size", background: "linear-gradient(115deg,#061630,#0a3669)" }}>
      <span className="relative block overflow-hidden" style={{ height: wide ? "37%" : "60%" }}>
        <img src={item.src} alt={item.alt} draggable={false} decoding="async"
          className="absolute top-0 h-auto max-w-none"
          style={{ width: premium ? "145%" : item.src.includes("vinho") ? "116%" : "100%", left: 0 }} />
        {premium && (
          <span className="absolute inset-y-0 flex flex-col justify-center font-bold uppercase"
            style={{ background: "#141414", width: "44%", right: 0, padding: "4cqw", fontSize: "7cqw", lineHeight: 1.1 }}>
            {item.brand}
            <span style={{ fontSize: "4.6cqw", marginTop: "2cqw", color: accent }}>Premium</span>
          </span>
        )}
      </span>
      <span className="flex flex-col items-center justify-center" style={{ height: wide ? "63%" : "40%", lineHeight: 1.12 }}>
        {wide && <span style={{ fontSize: "5cqw", marginBottom: "4cqw" }}>{coral ? "Básica feminina coral" : "Combine cores, tamanhos e marcas"}</span>}
        <span className="font-semibold uppercase" style={{ fontSize: "4.6cqw", letterSpacing: ".07em", color: accent }}>{item.pack} por</span>
        <strong style={{ fontSize: "12cqw", letterSpacing: "-.04em" }}>{combo}</strong>
        <span style={{ fontSize: "5.2cqw", marginTop: "1cqw" }}>{unit} a unidade</span>
      </span>
    </span>
  )
}

const images: Card[] = [
  ...campaigns,
  ...Array.from({ length: 10 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0")
    return {
      src: `/images/carousel/look_local_${number}_3_quadrado_loja.webp`,
      alt: `Novidade de moda ${index + 1}`,

    }
  }),
]

export default function ImageCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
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
    if (paused || hovered) motion.current?.pause()
    else motion.current?.play()
  }, [paused, hovered])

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
        onPointerEnter={(event: React.PointerEvent) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onPointerCancel={() => setHovered(false)}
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
                  const destination = item.offer
                    ? "/marcas/schalk?oferta=" + (item.src.includes("premium") ? "premium" : "basicas")
                    : item.src.includes("look_local_01_") ? "/products/meta-camiseta-basica-masculina-simbolo-boneco-preto"
                    : item.src.includes("look_local_07_") ? "/products/moda-masculina-camiseta-basica"
                    : "/categories/ecossistema-moda"
                  const picture = item.offer ? <Campaign item={item} /> : (
                    <img src={item.src} alt={item.alt} draggable={false}
                      className="h-full w-full object-cover"
                      loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                  )
                  return (
                    <div key={item.src} className="aspect-square w-[72vw] max-w-[280px] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[42vw] md:w-[28vw] lg:w-[22vw] xl:w-[20vw]">
                      <Link href={destination} prefetch={false}
                          className="block h-full" tabIndex={copy ? -1 : 0}
                          onFocus={(event: React.FocusEvent<HTMLAnchorElement>) => {
                            if (!copy && event.currentTarget.matches(":focus-visible") && motion.current) {
                              if (trackRef.current?.parentElement) trackRef.current.parentElement.scrollLeft = 0
                              motion.current.currentTime = index * step
                            }
                          }}
                          >{picture}</Link>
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
