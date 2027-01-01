export const metadata = {
  title: "Parcerias comerciais | AM Multimarcas",
  description: "Conheça as possibilidades de parceria com o Shopping Jucurutu.",
  robots: { index: false, follow: false },
}

const opportunities = [
  { title: "Publicidade", description: "Divulgue sua empresa, marca ou oferta em espaços patrocinados." },
  { title: "Lojas parceiras", description: "Apresente seu catálogo e proponha uma parceria comercial." },
  { title: "Fornecedores", description: "Apresente seus produtos e condições de fornecimento." },
]

export default function PartnershipsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 text-[#071d49] sm:px-6">
      <header className="rounded-3xl bg-[#071d49] p-8 text-white">
        <p className="text-sm font-semibold text-[#b9e3ff]">AM Multimarcas — Shopping Jucurutu</p>
        <h1 className="mt-3 text-3xl font-bold">Central de Parcerias</h1>
        <p className="mt-3">Conectamos empresas, marcas e oportunidades comerciais.</p>
      </header>
      <section aria-label="Modalidades de parceria" className="mt-8 grid gap-4 md:grid-cols-3">
        {opportunities.map(({ title, description }) => (
          <article key={title} className="rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3">{description}</p>
            <a className="mt-5 inline-block rounded-full bg-[#005f73] px-5 py-3 font-semibold text-white"
              href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá, AM Multimarcas! Gostaria de conversar sobre uma parceria: " + title)}
              target="_blank" rel="noopener noreferrer">Consultar condições</a>
          </article>
        ))}
      </section>
      <section className="mt-8 rounded-2xl border border-gray-200 p-6" aria-label="Ofertas de afiliados">
        <p className="text-sm font-semibold">Publicidade — afiliados</p>
        <h2 className="mt-2 text-xl font-bold">Ofertas da Amazon</h2>
        <p className="mt-3">Conheça produtos de outras lojas. As compras são concluídas no site parceiro.</p>
        <a href="parcerias/amazon" className="mt-5 inline-block rounded-full bg-[#005f73] px-5 py-3 font-semibold text-white">Conhecer ofertas da Amazon</a>
        <p className="mt-3 text-sm">Como associado da Amazon, eu recebo por compras qualificadas.</p>
      </section>
      <p className="mt-8 text-sm">As propostas estão sujeitas à análise e à formalização de condições comerciais. Nenhuma contratação é realizada nesta página.</p>
    </main>
  )
}
