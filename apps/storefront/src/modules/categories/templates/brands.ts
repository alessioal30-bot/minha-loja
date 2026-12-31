import { listProducts } from "@lib/data/products"

const known = ["Max Titanium", "Schalk", "Crosby", "Technos", "Orient", "Mary Kay", "Missis Moda", "Maria Rica", "João Rico", "3 Altos"]
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()

export async function categoryBrands(categoryId: string, countryCode: string, fashionIds?: string[]) {
  const groups = new Map<string, { name: string, ids: string[] }>()
  let pageParam: number | null = 1
  while (pageParam) {
    const batch: Awaited<ReturnType<typeof listProducts>> = await listProducts({
      countryCode, pageParam,
      queryParams: { category_id: [categoryId], limit: 1600, fields: "id,title,handle,metadata", order: "-created_at" },
    })
    for (const product of batch.response.products) {
      if (fashionIds) {
        if (/^relogio-/.test(product.handle ?? "") || /^relogio /.test(normalize(product.title))) continue
        fashionIds.push(product.id)
      }
      const raw = product.metadata?.marca || product.metadata?.brand || product.metadata?.brand_name
      const title = " " + normalize(product.title) + " "
      const name = typeof raw === "string" && raw.trim() ? raw.trim() :
        known.find(item => title.includes(" " + normalize(item) + " "))
      if (!name) continue
      const key = normalize(name)
      if (!key) continue
      const group = groups.get(key) || { name, ids: [] as string[] }
      group.ids.push(product.id)
      groups.set(key, group)
    }
    pageParam = batch.response.products.length ? batch.nextPage : null
  }
  return groups
}
