import PaginatedProducts from "@modules/store/templates/paginated-products"

export default async function Search({ params, searchParams }: {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ page?: string, q?: string }>
}) {
  const { countryCode } = await params
  const { page, q } = await searchParams
  const search = typeof q === "string" ? q.trim().slice(0, 100) : ""
  return (
    <section className="content-container py-8">
      <h1 className="mb-6 text-2xl font-bold">{search ? "Busca por " + search : "Produtos"}</h1>
      <PaginatedProducts countryCode={countryCode} page={Math.max(1, parseInt(page || "1", 10) || 1)} search={search} sortBy="created_at" />
    </section>
  )
}
