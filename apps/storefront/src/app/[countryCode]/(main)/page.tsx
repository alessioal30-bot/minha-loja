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
      <section id="ofertas" className="flex scroll-mt-44 flex-wrap items-center justify-center gap-4 bg-[#071d49] p-5">
        <h2 className="w-full text-center text-2xl font-bold text-white">Promoções</h2>
        <div className="mx-auto grid max-w-4xl grid-cols-2 items-center gap-3">
          <a className="col-span-2 block overflow-hidden rounded-xl bg-white" href="https://wa.me/5584998388771?text=Ol%C3%A1!%20Quero%20consultar%20a%20oferta%20de%203%20b%C3%A1sicas%20Schalk%20e%20Crosby%20por%20R%24%20149%2C90%20%C2%B7%20Avulsa%20R%24%2089%2C90"><img className="w-full h-auto" loading="lazy" src="/images/am-shopping/oferta-combinadas.png" alt="3 básicas Schalk e Crosby por R$ 149,90 · Avulsa R$ 89,90" /></a>
          <a className="block overflow-hidden rounded-xl bg-white" href="https://wa.me/5584998388771?text=Ol%C3%A1!%20Quero%20consultar%20a%20oferta%20de%203%20b%C3%A1sicas%20Schalk%20por%20R%24%20149%2C90"><img className="w-full h-auto" loading="lazy" src="/images/am-shopping/oferta-branca.png" alt="3 básicas Schalk por R$ 149,90" /></a>
          <a className="block overflow-hidden rounded-xl bg-white" href="https://wa.me/5584998388771?text=Ol%C3%A1!%20Quero%20consultar%20a%20oferta%20de%202%20camisetas%20premium%20Schalk%20por%20R%24%20150%2C00%20%C2%B7%20Frete%20gr%C3%A1tis%20e%20at%C3%A9%2018x"><img className="w-full h-auto" loading="lazy" src="/images/am-shopping/oferta-premium.png" alt="2 camisetas premium Schalk por R$ 150,00 · Frete grátis e até 18x" /></a>
        </div>
        <a className="rounded-full bg-white px-6 py-3 font-semibold" href="https://wa.me/5584998388771?text=Ol%C3%A1%2C%20quero%20fazer%20um%20or%C3%A7amento%20no%20atacado">Orçamento no atacado</a>
      </section>
      <CategoryHighlights />
      <ImageCarousel />
    </div>
  )
}
