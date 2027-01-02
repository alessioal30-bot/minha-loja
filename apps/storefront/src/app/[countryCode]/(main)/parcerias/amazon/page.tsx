export const metadata = {
  title: "Amazon | AM Multimarcas",
  description: "Conheça nossa parceria de afiliados com a Amazon.",
  robots: { index: false, follow: false },
}

const amazonUrl = "https://www.amazon.com.br/?tag=ammultimarcas-20"

const photos = ["/images/am-shopping/moda-verde.jpg", "/images/banner-mary-kay.webp", "/images/nutricao-comida-suplementos-vitaminas.webp", "/images/am-shopping/orient-yn6ss030.jpg"]

export default function AmazonPartnerPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 text-[#071d49] sm:px-6">
      <a href="/br/parcerias" className="inline-block mb-4 font-semibold text-[#005f73]">← Central de Parcerias</a>
      <section className="relative isolate overflow-hidden rounded-3xl px-6 py-8 text-white md:px-10 md:py-10" style={{ background: "linear-gradient(115deg,#061c47 25%,#054387 72%,#087e95)" }}>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20" aria-hidden="true" style={{ backgroundImage: "radial-gradient(#d3f4ff 1px,transparent 1px)", backgroundSize: "18px 18px" }} />
        <div className="relative md:w-3/5">
          <p className="text-xs font-bold tracking-[0.19em] text-sky-200">PUBLICIDADE  /  AFILIADOS</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Explore a Amazon</h1>
          <p className="mt-3 max-w-md text-base text-sky-50">Como associado da Amazon, eu recebo por compras qualificadas.</p>
          <a href={amazonUrl} target="_blank" rel="sponsored noopener noreferrer" className="mt-5 inline-block rounded-full bg-white px-5 py-3 text-sm font-bold text-[#071d49] hover:bg-sky-100">Visitar a Amazon ↗</a>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-[4%] top-0 hidden h-full w-[35%] items-center justify-center md:flex">
          <img src="/images/nutricao-comida-suplementos-vitaminas.webp" alt="" className="h-[62%] w-[34%] -rotate-12 rounded-2xl border-4 border-white object-cover shadow-xl" />
          <div className="relative z-10 -mx-4 h-[79%] w-[39%] overflow-hidden rounded-2xl border-4 border-white shadow-xl"><img src="/images/am-shopping/moda-verde.jpg" alt="" className="h-full w-full object-cover" style={{ transform: "scale(1.55)", transformOrigin: "center 16%" }} /></div>
          <img src="/images/banner-mary-kay.webp" alt="" className="h-[62%] w-[34%] rotate-12 rounded-2xl border-4 border-white object-cover shadow-xl" />
        </div>
      </section>
      <section className="mt-8" aria-label="Categorias de interesse">
        <h2 className="text-2xl font-bold">Explore por categoria</h2>
        <p className="mt-2">Fotos ilustrativas. Cada botão abre uma busca na Amazon. Os preços e a disponibilidade são informados pela loja parceira.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["Moda", "Compare a tabela de medidas com uma peça que você já usa."], ["Beleza", "Confira a tonalidade, o acabamento e o volume da embalagem."], ["Suplementos alimentares", "Compare a quantidade de porções e confira a lista de ingredientes."], ["Acessórios", "Confira dimensões, materiais e compatibilidade antes de escolher."]].map(([category, tip], index) => (
            <article key={category} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200">
              <div className="h-48 overflow-hidden"><img src={photos[index]} alt="" className="h-full w-full object-cover" style={{ objectPosition: index === 0 ? "center top" : index === 1 ? "85% center" : "center", transform: index === 0 ? "scale(1.82)" : index === 1 ? "scale(1.52)" : "none", transformOrigin: index === 0 ? "center 5%" : "73% 75%" }} /></div>
              <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-bold">{category}</h3>
              <p className="mt-2 mb-4 flex-1 text-sm">{tip}</p>
              <a href={"https://www.amazon.com.br/s?k=" + encodeURIComponent(category) + "&tag=ammultimarcas-20"}
                target="_blank" rel="sponsored noopener noreferrer"
                className="text-center inline-block rounded-full bg-[#005f73] px-4 py-2 font-semibold text-white">
                Buscar na Amazon
              </a>
              <p className="mt-2 text-xs">Publicidade · Link de afiliado</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <p className="mt-6 text-sm">Publicidade — link de afiliado. A compra é realizada no site da Amazon, conforme os preços, disponibilidade e condições apresentados naquele site.</p>
    </main>
  )
}
