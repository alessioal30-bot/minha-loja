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

export default async function BrandPage({ params, searchParams }: {
  params: Promise<{ countryCode: string, slug: string }>
  searchParams: Promise<{ page?: string, marca?: string }>
}) {
  const { countryCode, slug } = await params
  const brand = brands.find(item => item.slug === slug)
  if (!brand) notFound()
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
      <img className="mt-4 max-h-[420px] w-full rounded-2xl bg-sky-50 object-contain" src={"/images/" + brand.image} alt={brand.name} />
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
      <PaginatedProducts countryCode={countryCode} page={page} sortBy="created_at" categoryId={nutrition?.id} productsIds={ids} orderedBrand={Boolean(ids)} search={nutrition || ids ? undefined : selected} />
    </section>
  )
}

