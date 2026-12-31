import ProductPreview from "@modules/products/components/product-preview"
import { getRegion } from "@lib/data/regions"
import { listProducts } from "@lib/data/products"
import { getCategoryByHandle, listCategories } from "@lib/data/categories"
import { notFound } from "next/navigation"
import { brands } from "@modules/home/brands"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import Link from "@modules/common/components/localized-client-link"

async function mariaRicaIds(countryCode: string) {
  const categories = await listCategories({ limit: 100, fields: "id,handle" })
  const categoryIds = categories
    .filter(item => item.handle.startsWith("moda-intima") || item.handle === "cuecas-adulto")
    .map(item => item.id)
  if (!categoryIds.length) return []
  const ids = new Set<string>()
  let pageParam: number | null = 1
  while (pageParam) {
    const batch: Awaited<ReturnType<typeof listProducts>> = await listProducts({
      countryCode, pageParam,
      queryParams: { category_id: categoryIds, fields: "id,handle", limit: 250, order: "id" },
    })
    for (const product of batch.response.products) {
      if (product.handle?.startsWith("maria-rica-") || product.handle?.startsWith("joao-rico-")) {
        ids.add(product.id)
      }
    }
    pageParam = batch.nextPage
  }
  return Array.from(ids)
}

const promotionProducts = {
  "basicas": [
    "prod_01M3CEAF7BBW1P2RTSGSF61MJV",
    "prod_01M3CEAZT3SJ7JBNX23W3QSQ9B",
    "prod_01M452RR62N4HEMT7298R3SQB3",
    "prod_01M452RTGCYDCZ1AHSZ69KKHR2",
    "prod_01M452RWYHWGTA8RH03P00KWR6",
    "prod_01M452S0P8B2PSZBJAE86G5N6R",
    "prod_01M452RZSGYHDZ2VXSFZ63RSS9",
    "prod_01M452R10E5ZK0BXMYMRWV56TF",
    "prod_01M452R38X9S6RFG5Q400AAH7T",
    "prod_01M452R85H1JD5MG3EM27Y0CTC",
    "prod_01M452R6JS0R0CYNPHXBAG7XCW",
    "prod_01M452RHT9WRT54KJ3E6EPFRTW",
    "prod_01M452RPP9Q9QNW1MFGGGHSBG6",
    "prod_01M452S2AQPH2CVJC040P0JVNK",
    "prod_01M452SAGXN1YCRYMD2P9W484R",
    "prod_01M452SB0HT88CK42XRB6HJX51",
    "prod_01M452SEQME2BRSB6ZA6FA22K9"
  ],
  "premium": [
    "prod_01M3CEAHV2K1P726PTGGRMQJCX",
    "prod_01M452S1N28331XQJP6ZDFNGMT",
    "prod_01M7NX4RXJ2B32WC29Q83PV4HY",
    "prod_01M452R23AVY043PZ9JYG1T7PB",
    "prod_01M7NX8CMJ5PHNM1VZ9RAP8385",
    "prod_01M452RVWV26Z5RB4KKSH90GN6"
  ]
}

export default async function BrandPage({ params, searchParams }: {
  params: Promise<{ countryCode: string, slug: string }>
  searchParams: Promise<{ page?: string, marca?: string, oferta?: string }>
}) {
  const { countryCode, slug } = await params
  const brand = brands.find(item => item.slug === slug)
  if (!brand) notFound()
  const offer = (await searchParams).oferta
  if (slug === "schalk" && (offer === "basicas" || offer === "premium")) {
    const ids = promotionProducts[offer]
    const [region, result] = await Promise.all([
      getRegion(countryCode),
      listProducts({ countryCode, queryParams: { id: ids, limit: ids.length } }),
    ])
    if (!region) notFound()
    return (
      <section className="content-container py-8">
        <Link href="/#ofertas" className="text-sm text-blue-700">← Voltar às ofertas</Link>
        <h1 className="mt-5 text-2xl font-bold text-[#071d49]">
          {offer === "basicas" ? "3 básicas Schalk e Crosby por R$ 150,00" : "2 T-shirts Premium Schalk por R$ 150,00"}
        </h1>
        <p className="my-4">R$ 89,00 a unidade. Escolha cada peça e o tamanho. O desconto entra automaticamente no carrinho.</p>
        <Link href="/cart" className="mb-6 inline-block rounded-full bg-blue-700 px-5 py-3 text-white">Ver carrinho</Link>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {result.response.products.filter(product => ids.includes(product.id)).map(product => (
            <ProductPreview key={product.id} product={product} region={region} />
          ))}
        </div>
        <a className="mt-6 inline-block text-green-800" href={"https://wa.me/5584998388771?text=" + encodeURIComponent("Olá! Quero consultar a promoção de " + offer)}>Consultar pelo WhatsApp</a>
      </section>
    )
  }
  const page = Math.max(1, Number.parseInt((await searchParams).page || "1", 10) || 1)
  const watches = slug === "technos-orient"
  const selected = watches && (await searchParams).marca === "orient" ? "Orient" : brand.search
  const category = slug === "nutricao-alimentar" ? "/categories/nutricao-alimentar" : slug === "mary-kay" ? "/categories/cosmeticos" : null
  const nutrition = slug === "nutricao-alimentar" ? await getCategoryByHandle(["nutricao-alimentar"]) : undefined
  const ids = slug === "maria-rica-joao-rico" ? await mariaRicaIds(countryCode) : undefined
  const message = encodeURIComponent("Olá! Quero conhecer os produtos de " + brand.name + ".")
  return (
    <section className="content-container py-8">
      <Link href="/" className="text-sm text-blue-700">← Início</Link>
      <a href={slug === "3-altos" ? "https://wa.me/5584998388771?text=" + message : "#comprar"}><img className="mt-4 max-h-[420px] w-full rounded-2xl bg-sky-50 object-contain" src={"/images/" + brand.image} alt={brand.name} /></a>
      <h1 className="my-5 text-3xl font-bold text-[#071d49]">{brand.name}</h1>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <a href={"https://wa.me/" + (slug === "mary-kay" ? "558499893205" : "5584998388771") + "?text=" + message} className="rounded-full bg-[#005f73] px-5 py-3 text-white">Consultar pelo WhatsApp</a>
        {slug === "missis-moda" && <><Link href="/moda-intima">Moda íntima</Link><a href="https://wa.me/558496130844">Segundo contato WhatsApp</a></>}
        {category && <Link href={category}>Ver categoria →</Link>}
        {slug === "maria-rica-joao-rico" && <Link href="/buscar?q=Jo%C3%A3o%20Rico">Ver João Rico →</Link>}
      </div>
      {watches && (
        <nav aria-label="Marcas de relógios" className="mb-6 flex gap-3">
          {["Technos", "Orient"].map(name => (
            <Link key={name} href={"/marcas/technos-orient?marca=" + name.toLowerCase()} aria-current={selected === name ? "page" : undefined} className={selected === name ? "rounded-full bg-[#071d49] px-5 py-2 text-white" : "rounded-full border px-5 py-2"}>
              {name}
            </Link>
          ))}
        </nav>
      )}
      <div id="comprar" className="scroll-mt-44">
        <Link href="/cart" className="mb-5 inline-block font-semibold text-blue-700">Ver carrinho →</Link>
        <PaginatedProducts countryCode={countryCode} page={page} sortBy="created_at" categoryId={nutrition?.id} productsIds={ids} orderedBrand={Boolean(ids)} search={nutrition || ids ? undefined : selected} />
      </div>
    </section>
  )
}

