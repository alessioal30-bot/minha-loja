import PartnerRail from "./partner-rail"
import CategoryHighlights from "@modules/home/components/category-highlights"
import BannerCarousel from "@modules/home/components/banner-carousel"
import ImageCarousel from "@modules/home/components/image-carousel"
import Link from "@modules/common/components/localized-client-link"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import ProductPreview from "@modules/products/components/product-preview"


export const metadata = {
  title: "AM Multimarcas | Shopping Jucurutu",
  description: "Moda, suplementos e beleza com atendimento pelo WhatsApp.",
}

const categories = [
  ["Farmacêuticos", "/categories/farmaceuticos", "farmaceuticos-luvas-mascaras.webp"],
  ["Cosméticos", "/categories/cosmeticos", "banner-mary-kay.webp"],
  ["Nutrição Alimentar", "/categories/nutricao-alimentar", "nutricao-comida-suplementos-vitaminas.webp"],
  ["Moda", "/categories/ecossistema-moda", "am-shopping/moda-verde.jpg"],
  ["Moda Íntima", "/moda-intima", "banner-missis-moda.webp"],
  ["Acessórios", "/categories/ecossistema-moda/acessorios", "am-shopping/orient-yn6ss030.jpg"],
]

export default async function Home({ params }: { params: Promise<{ countryCode: string }> }) {
  const { countryCode } = await params
  const [region, result] = await Promise.all([
    getRegion(countryCode),
    listProducts({ countryCode, queryParams: { limit: 4, order: "-created_at", fields: "id,title,handle,thumbnail,images,*variants.calculated_price" } }),
  ])

  return (
    <div className="bg-white text-[#071d49]">
      <h1 className="sr-only">AM Multimarcas — Shopping Jucurutu</h1>
      <nav id="categorias" aria-label="Departamentos" className="scroll-mt-40 mx-auto grid max-w-7xl grid-cols-3 gap-x-1 gap-y-4 px-2 py-5 md:grid-cols-6 md:px-5">
        {categories.map(([name, href, image]) => (
          <Link key={name} href={href} className="group flex flex-col items-center gap-2 text-center text-xs font-semibold sm:text-sm lg:text-base">
            <span className="relative grid aspect-square w-[86%] max-w-[134px] place-items-center overflow-hidden rounded-full border-2 border-[#4169e1] bg-[#b9e3ff] transition group-hover:border-[#005f73]">
              <img src={"/images/" + image} alt="" className={name === "Moda" ? "absolute -top-[1%] -left-[46%] h-auto w-[200%] max-w-none" : "h-full w-full object-cover"} />
            </span>
            {name}
          </Link>
        ))}
      </nav>
      <BannerCarousel />
      <section className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold md:text-3xl">Novidades</h2>
          <Link href="/buscar" className="font-semibold text-[#0033cc]">Ver tudo →</Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {region && result.response.products.map(product => (
            <li key={product.id}><ProductPreview product={product} region={region} /></li>
          ))}
        </ul>
      </section>
      <section id="atacado" className="mx-auto max-w-7xl scroll-mt-44 px-3 py-6 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-gradient-to-r from-[#071d49] via-[#093778] to-[#005f73] p-6 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b9e3ff]">Para empresas e revendedores</p>
            <h2 className="mt-2 text-3xl font-bold">Compras no atacado</h2>
            <p className="mt-3 max-w-lg text-base">Envie sua lista de produtos, as quantidades e o CEP de entrega para receber uma cotação pelo WhatsApp.</p>
          </div>
          <a href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá, AM Multimarcas! Quero uma cotação no atacado.\nProdutos e quantidades: \nCEP de entrega: ")}
            target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 font-bold text-[#071d49] shadow-lg hover:bg-[#b9e3ff]">
            Solicitar cotação <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <CategoryHighlights />
      <ImageCarousel />
      <PartnerRail />
      <a href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá, AM Multimarcas! Preciso de ajuda com uma compra.")}
        target="_blank" rel="noopener noreferrer" aria-label="Falar com a AM Multimarcas pelo WhatsApp"
        className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-30 grid h-14 w-14 place-items-center rounded-full border-2 border-white text-white transition hover:scale-105 md:bottom-6 md:right-6"
        style={{ background: "radial-gradient(circle at 35% 20%, #75f676, #089f38 55%, #006524)", boxShadow: "0 4px 12px #0004, inset 0 -3px 4px #004c24" }}>
        <svg viewBox="0 0 32 32" aria-hidden="true" className="h-10 w-10 fill-current">
        <path d="M16.01 3.2A12.7 12.7 0 0 0 5.08 22.36L3.4 28.5l6.3-1.65A12.7 12.7 0 1 0 16.01 3.2Zm0 23.1c-1.93 0-3.83-.52-5.48-1.5l-.4-.24-3.74.98 1-3.64-.26-.42a10.36 10.36 0 1 1 8.88 4.82Zm5.69-7.76c-.31-.16-1.84-.91-2.13-1.02-.28-.1-.49-.16-.7.16-.2.31-.8 1.02-.98 1.23-.18.2-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.53-.93-.83-1.55-1.85-1.73-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.7-.96-2.33-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.05-1.07 2.56s1.1 2.98 1.25 3.19c.16.2 2.17 3.31 5.27 4.64.74.32 1.32.52 1.77.66.74.23 1.42.2 1.95.12.59-.09 1.84-.75 2.1-1.48.26-.72.26-1.33.18-1.47-.08-.13-.28-.21-.59-.36Z" />
      </svg>
      </a>
    </div>
  )
}
