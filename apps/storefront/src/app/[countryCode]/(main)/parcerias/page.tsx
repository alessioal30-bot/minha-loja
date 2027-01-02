export const metadata = {
  title: "Parcerias comerciais | AM Multimarcas",
  description: "Conheça as possibilidades de parceria com o Shopping Jucurutu.",
  robots: { index: false, follow: false },
}

const plans = [
  ["Cadastro simples", "Grátis", "Nome e segmento da empresa"],
  ["Básico", "R$ 9,90", "Logotipo e contato por WhatsApp"],
  ["Destaque", "R$ 19,90", "Banner, logotipo e contato"],
  ["Premium", "R$ 39,90", "Página exclusiva e presença no carrossel"],
  ["Patrocinador", "R$ 79,90", "Destaque na página inicial"],
]

const opportunities = [
  { title: "Publicidade", description: "Divulgue sua empresa, marca ou oferta em espaços patrocinados." },
  { title: "Lojas parceiras", description: "Apresente seu catálogo e proponha uma parceria comercial." },
  { title: "Fornecedores", description: "Apresente seus produtos e condições de fornecimento." },
]

const icons = [
  "M4 21V4h16v17H4ZM8 9h8M8 13h8M8 17h4",
  "M3 10l2-6h14l2 6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 14v6h14v-6M10 20v-4h4v4",
  "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
  "M3 6l5 5 4-8 4 8 5-5-2 12H5ZM6 21h12",
  "M3 9v6h5l12 5V4L8 9H3ZM8 9v6M5 15l2 6h4l-2-5",
]

function WhatsApp() {
  return (
    <span aria-hidden="true" className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white shadow-md"
      style={{ background: "radial-gradient(circle at 32% 15%,#8fff99,#12b34b 53%,#006031 95%)", boxShadow: "inset 0 -2px 3px #005926,0 2px 3px #00254966" }}>
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="white" strokeWidth="1.8">
        <path d="M4 16a9 9 0 1 1 4 4l-5 1z" />
        <path stroke="none" fill="white" d="M8 6.8q-3 2 .6 6.5t7.5 3.7q1.8-.6 1.5-2.4l-3-1.5-1.4 1.3q-2.6-1.2-3.6-3.6l1-1.2L9.3 7Z" />
      </svg>
    </span>
  )
}

export default function PartnershipsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 text-[#071d49] sm:px-6">
      <section className="relative isolate overflow-hidden rounded-3xl px-6 py-8 text-white md:px-10 md:py-10" style={{ background: "linear-gradient(115deg,#061c47 25%,#054387 72%,#087e95)" }}>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20" aria-hidden="true" style={{ backgroundImage: "radial-gradient(#d3f4ff 1px,transparent 1px)", backgroundSize: "18px 18px" }} />
        <div className="relative md:w-3/5">
          <p className="text-xs font-bold tracking-[0.19em] text-sky-200">SHOPPING JUCURUTU</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Central de Parcerias</h1>
          <p className="mt-3 max-w-md text-base text-sky-50">Sua cidade, suas marcas, tudo em um só lugar.</p>
          <a href="#planos" className="mt-5 inline-block rounded-full bg-white px-5 py-3 text-sm font-bold text-[#071d49] hover:bg-sky-100">Conheça os planos ↓</a>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-[4%] top-0 hidden h-full w-[35%] items-center justify-center md:flex">
          <img src="/images/nutricao-comida-suplementos-vitaminas.webp" alt="" className="h-[62%] w-[34%] -rotate-12 rounded-2xl border-4 border-white object-cover shadow-xl" />
          <div className="relative z-10 -mx-4 h-[79%] w-[39%] overflow-hidden rounded-2xl border-4 border-white shadow-xl"><img src="/images/am-shopping/moda-verde.jpg" alt="" className="h-full w-full object-cover" style={{ transform: "scale(1.55)", transformOrigin: "center 16%" }} /></div>
          <img src="/images/banner-mary-kay.webp" alt="" className="h-[62%] w-[34%] rotate-12 rounded-2xl border-4 border-white object-cover shadow-xl" />
        </div>
      </section>
      <section className="mt-10" aria-labelledby="planos">
        <h2 id="planos" className="text-2xl font-bold">Anuncie no Shopping Jucurutu</h2>
        <p className="mt-2">Escolha um plano de lançamento e converse com nossa equipe pelo WhatsApp.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {plans.map(([name, price, benefit], index) => (
            <article key={name} className="flex flex-col rounded-2xl border border-sky-100 bg-sky-50 p-4">
              <svg className="mb-3 rounded-xl bg-white p-2 text-blue-700" width="40" height="40" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true"><path d={icons[index]} /></svg>
              <h3 className="font-bold">{name}</h3>
              <p className="mt-4 text-xl font-bold">{price}{price !== "Grátis" && <small className="text-sm font-normal"> / mês</small>}</p>
              <p className="mt-2 mb-6 text-sm">{benefit}</p>
              <a className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#005f73] px-2 py-3 text-center text-sm font-bold text-white"
                href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá! Quero informações sobre o plano " + name + " (" + price + ") no Shopping Jucurutu.")}
                target="_blank" rel="noopener noreferrer"><WhatsApp />Consultar plano</a>
            </article>
          ))}
        </div>
      </section>
      <section aria-label="Modalidades de parceria" className="mt-8 grid gap-4 md:grid-cols-3">
        {opportunities.map(({ title, description }) => (
          <article key={title} className="rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3">{description}</p>
            <a className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#005f73] px-5 py-3 font-semibold text-white"
              href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá, AM Multimarcas! Gostaria de conversar sobre uma parceria: " + title)}
              target="_blank" rel="noopener noreferrer"><WhatsApp />Consultar condições</a>
          </article>
        ))}
      </section>
      <section className="mt-8 rounded-2xl border border-gray-200 p-6" aria-label="Ofertas de afiliados">
        <p className="text-sm font-semibold">Publicidade — afiliados</p>
        <h2 className="mt-2 text-xl font-bold">Ofertas da Amazon</h2>
        <p className="mt-3">Conheça produtos de outras lojas. As compras são concluídas no site parceiro.</p>
        <a href="/br/parcerias/amazon" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#005f73] px-5 py-3 font-semibold text-white">Conhecer ofertas da Amazon</a>
        <p className="mt-3 text-sm">Como associado da Amazon, eu recebo por compras qualificadas.</p>
      </section>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {["Mercado Livre", "Shopee"].map(name => (
          <div key={name} className="flex items-center justify-between rounded-2xl border border-slate-200 p-5">
            <strong>{name}</strong><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Em breve</span>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm">As propostas estão sujeitas à análise e à formalização de condições comerciais. Nenhuma contratação é realizada nesta página.</p>
    </main>
  )
}
