"use client"

import { useEffect, useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { brands } from "@modules/home/brands"

export default function BannerCarousel() {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 })
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const brand = brands[active]

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true)
  }, [])

  useEffect(() => {
    if (paused || hover) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide(({ active }) => ({ previous: active, active: (active + 1) % brands.length }))
    }, 2000)
    return () => window.clearInterval(timer)
  }, [paused, hover])

  function choose(i: number) {
    setPaused(true)
    setSlide({ previous: active, active: (i + brands.length) % brands.length })
  }

  return (
    <section aria-label="Marcas em destaque" className="mx-auto max-w-7xl px-3 sm:px-6">
      <LocalizedClientLink
        href={"/marcas/" + brand.slug}
        prefetch={false}
        aria-label={"Ver " + brand.name}
        onFocus={() => setPaused(true)}
        onPointerEnter={(event: React.PointerEvent) => setHover(event.pointerType === "mouse")}
        onPointerLeave={() => setHover(false)}
        className="flex aspect-[2/1] w-full overflow-hidden rounded-2xl bg-[#edf6ff] sm:aspect-[5/2]"
      >
        <span key={active} className={previous < 0 ? "block h-full w-full" : "am-slide"}>
          {previous >= 0 && <img src={"/images/" + brands[previous].image} alt="" />}
          <img src={"/images/" + brand.image} alt={brand.name} className="h-full w-full object-contain" />
        </span>
      </LocalizedClientLink>
      <style>{`@keyframes am-slide {from{transform:translateX(0)}to{transform:translateX(-100%)}}
.am-slide{display:flex;width:100%;height:100%;animation:am-slide .48s ease-in-out forwards}
.am-slide img{width:100%;height:100%;flex:0 0 100%;object-fit:contain}
@media(prefers-reduced-motion:reduce){.am-slide{animation:none;transform:translateX(-100%)}}`}</style>
      <div className="flex items-center justify-center gap-1 py-2 text-[#071d49]">
        <button type="button" className="h-10 w-8 text-xl" aria-label="Anterior" onClick={() => choose(active - 1)}>‹</button>
        {brands.map((item, i) => (
          <button type="button" key={item.slug} aria-label={item.name} aria-current={active === i} onClick={() => choose(i)} className="grid h-10 w-5 place-items-center">
            <span className={active === i ? "h-2 w-5 rounded-full bg-[#0033cc]" : "h-2 w-2 rounded-full bg-slate-300"} />
          </button>
        ))}
        <button type="button" className="h-10 w-8 text-xl" aria-label="Próximo" onClick={() => choose(active + 1)}>›</button>
        <button type="button" className="h-10 text-xs font-semibold" onClick={() => setPaused(!paused)}>{paused ? "Reproduzir" : "Pausar"}</button>
      </div>
    </section>
  )
}
