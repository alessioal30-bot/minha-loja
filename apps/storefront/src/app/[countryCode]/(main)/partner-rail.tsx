"use client"

import { useEffect, useRef, useState } from "react"

const items = [
  ["Moda", "am-shopping/moda-verde.jpg", "Moda"],
  ["Air fryer Cadence 4,2 L", "cadence", ""],
  ["Beleza", "banner-mary-kay.webp", "Beleza"],
  ["Nutrição", "nutricao-comida-suplementos-vitaminas.webp", "Suplementos alimentares"],
  ["Acessórios", "am-shopping/orient-yn6ss030.jpg", "Acessórios"]
]

export default function PartnerRail() {
  const rail = useRef<HTMLDivElement>(null)
  const [paused, pause] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  function move(dir: number) {
    const row = rail.current
    if (!row || !row.children[1]) return
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left
    const end = row.scrollWidth - row.clientWidth
    row.scrollTo({ left: dir > 0 && row.scrollLeft >= end - 2 ? 0 : dir < 0 && row.scrollLeft < 2 ? end : row.scrollLeft + dir * step })
  }
  useEffect(() => {
    if (paused || hover || focus) return
    const timer = window.setInterval(() => move(1), 4000)
    return () => window.clearInterval(timer)
  }, [paused, hover, focus])
  return <section className="amPartners" aria-label="Lojas parceiras" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <style>{`
.amPartners{background:#f1f7ff;color:#091e44;padding:30px 5% 34px}
.amPartners>div{max-width:1220px;margin:auto}
.amPartners header,.amPartners article div,.amPartners nav{display:flex;align-items:center;justify-content:space-between;gap:7px}
.amPartners small{font-size:11px;letter-spacing:2px;color:#164aaa;font-weight:700}
.amPartners h2{font:bold clamp(22px,3vw,32px)/1.15 Arial;margin:5px 0 12px}
.amPartners button{background:white;border:1px solid #cad9ed;border-radius:24px;height:40px;min-width:40px;padding:0 12px;color:inherit;cursor:pointer}
.amPartners button:hover{background:#dcecff}
.amPartners .amRow{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;padding:4px 0}
.amPartners article{flex:0 0 calc(25% - 12px);scroll-snap-align:start;border-radius:18px;background:white;overflow:hidden}
.amPartners img{width:100%;height:155px;display:block;object-fit:cover;object-position:center 20%}
.amPartners article div{padding:16px;font-size:16px;flex-wrap:wrap}
.amPartners strong{display:block;font-size:13px;color:#385575;border-bottom:3px solid #ffae35;padding-bottom:3px}
.amPartners article a{display:block;text-decoration:none;color:inherit}
.amPartners article a:focus-visible{outline:3px solid #05e;outline-offset:-4px}
.amPartners article a:hover{color:#03c;background:#fafcff}
.amPartners article span{display:block;padding:0 16px 16px;font-size:13px;color:#164aaa}
.amPartners p{font-size:13px;line-height:1.55;margin:12px 0 0;color:#415772}
@media(max-width:960px){.amPartners article{flex-basis:calc(50% - 8px)}}
@media(max-width:600px){.amPartners article{flex-basis:83%}.amPartners header{flex-wrap:wrap;margin-bottom:10px}.amPartners img{height:175px}}
@media(prefers-reduced-motion:reduce){.amPartners .amRow{scroll-behavior:auto}}
    `}</style>
    <div>
      <header><div><small>PUBLICIDADE · AFILIADOS</small><h2>Lojas parceiras</h2></div>
        <nav aria-label="Controles das lojas parceiras">
          <button aria-label="Anterior" onClick={() => move(-1)}>←</button>
          <button aria-label="Próximo" onClick={() => move(1)}>→</button>
          <button onClick={() => pause(!paused)}>{paused ? "Reproduzir" : "Pausar"}</button>
        </nav>
      </header>
      <div className="amRow" ref={rail} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
        {items.map(([name, image, query]) => {
          const body = <>{query ? <img src={"/images/" + image} loading="lazy" alt="" /> : <svg aria-hidden="true" width="100%" height="155" viewBox="0 0 300 155" style={{background:"#ffea96",display:"block"}}><defs><linearGradient id="airBody"><stop stopColor="#111827"/><stop offset=".3" stopColor="#4b5361"/><stop offset=".8" stopColor="#161c27"/><stop offset="1" stopColor="#0b101b"/></linearGradient></defs><circle cx="150" cy="76" r="72" fill="#fff2bd"/><ellipse cx="150" cy="140" rx="68" ry="6" fill="#e6c36c"/><rect x="93" y="13" width="114" height="127" rx="31" fill="url(#airBody)"/><rect x="103" y="24" width="94" height="46" rx="19" fill="#121722"/>{[129,171].map(x=><g key={x}><circle cx={x} cy="47" r="15" fill="#d2d7e1"/><circle cx={x} cy="47" r="12" fill="#282e37"/><path d={"M"+x+" 36v6"} stroke="white" strokeWidth="2"/></g>)}<path d="M94 81h112" stroke="#080c11" strokeWidth="4"/><rect x="139" y="76" width="22" height="54" rx="8" fill="#090e17" stroke="#6d7582"/><rect x="143" y="80" width="14" height="9" rx="3" fill="#c3c8ce"/></svg>}
            <div><b>{name}</b><strong style={{borderColor: query ? "#ffae35" : "#ffdc00"}}>{query ? "Amazon" : "Mercado Livre"}</strong></div>
            <span>{query ? "Buscar na Amazon ↗" : "Ver no Mercado Livre ↗"}</span></>
          return <article key={image + query}>{<a target="_blank" rel="sponsored noopener noreferrer" href={query ? "https://www.amazon.com.br/s?k=" + encodeURIComponent(query) + "&tag=ammultimarcas-20" : "https://meli.la/2yQ9Aqb"}>{body}</a>}</article>
        })}
      </div>
      <p>Como associado da Amazon, eu recebo por compras qualificadas. Também podemos receber comissão no Mercado Livre. Imagens ilustrativas. A compra é feita na loja parceira.</p>
    </div>
  </section>
}
