export const metadata = {
  title: "Amazon | AM Multimarcas",
  description: "Conheça nossa parceria de afiliados com a Amazon.",
  robots: { index: false, follow: false },
}

const amazonUrl = "https://www.amazon.com.br/?tag=ammultimarcas-20"

export default function AmazonPartnerPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 text-[#071d49] sm:px-6">
      <section className="rounded-3xl bg-[#071d49] p-8 text-white">
        <p className="text-sm font-semibold text-[#b9e3ff]">Shopping Jucurutu</p>
        <h1 className="mt-3 text-3xl font-bold">Amazon — Ofertas de parceiros</h1>
        <p className="mt-4">Explore produtos disponíveis diretamente na Amazon.</p>
        <p className="mt-4 text-sm">Como associado da Amazon, eu recebo por compras qualificadas.</p>
        <a href={amazonUrl} target="_blank" rel="sponsored noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-bold text-[#071d49]">
          Visitar a Amazon
        </a>
      </section>
      <section className="mt-8" aria-label="Categorias de interesse">
        <h2 className="text-2xl font-bold">Explore por categoria</h2>
        <p className="mt-2">Sugestões de busca na Amazon. Os preços e a disponibilidade são informados pela loja parceira.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["Moda", "Beleza", "Suplementos alimentares", "Acessórios"].map(category => (
            <article key={category} className="rounded-2xl border border-gray-200 p-5">
              <h3 className="text-lg font-bold">{category}</h3>
              <a href={"https://www.amazon.com.br/s?k=" + encodeURIComponent(category) + "&tag=ammultimarcas-20"}
                target="_blank" rel="sponsored noopener noreferrer"
                className="mt-4 inline-block rounded-full bg-[#005f73] px-4 py-2 font-semibold text-white">
                Buscar na Amazon
              </a>
              <p className="mt-2 text-xs">Link de afiliado</p>
            </article>
          ))}
        </div>
      </section>
      <p className="mt-6 text-sm">Publicidade — link de afiliado. A compra é realizada no site da Amazon, conforme os preços, disponibilidade e condições apresentados naquele site.</p>
    </main>
  )
}
