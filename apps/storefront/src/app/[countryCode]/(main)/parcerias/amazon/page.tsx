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
      <p className="mt-6 text-sm">Publicidade — link de afiliado. A compra é realizada no site da Amazon, conforme os preços, disponibilidade e condições apresentados naquele site.</p>
    </main>
  )
}
