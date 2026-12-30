import InteractiveLink from "@modules/common/components/interactive-link"
import { listProductsWithSort } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { OptionValueIds } from "@lib/util/product-option-filters"
import ProductPreview from "@modules/products/components/product-preview"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const PRODUCT_LIMIT = 12

type PaginatedProductsParams = {
  q?: string
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  order?: string
}

export default async function PaginatedProducts({
  sortBy,
  page,
  collectionId,
  categoryId,
  productsIds,
  orderedBrand,
  search,
  countryCode,
  optionValueIds,
}: {
  sortBy?: SortOptions
  page: number
  collectionId?: string
  categoryId?: string | string[]
  search?: string
  productsIds?: string[]
  orderedBrand?: boolean
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const queryParams: PaginatedProductsParams = {
    limit: 12,
  }

  if (search) queryParams.q = search

  if (collectionId) {
    queryParams["collection_id"] = [collectionId]
  }

  if (categoryId) {
    queryParams["category_id"] = Array.isArray(categoryId) ? categoryId : [categoryId]
  }

  const sliceBrand = orderedBrand && sortBy === "created_at" && !optionValueIds?.length
  if (productsIds) {
    queryParams.id = sliceBrand ? productsIds.slice((page - 1) * PRODUCT_LIMIT, page * PRODUCT_LIMIT) : productsIds
    if (!queryParams.id.length) return <p>Não há produtos nesta página.</p>
  }

  if (sortBy === "created_at") {
    queryParams["order"] = "created_at"
  }

  const [region, result] = await Promise.all([getRegion(countryCode), listProductsWithSort({ page: sliceBrand ? 1 : page, queryParams, sortBy, countryCode, optionValueIds })])
  if (!region) return null
  const { response: { products, count } } = result

  const totalPages = Math.ceil((sliceBrand && productsIds ? productsIds.length : count) / PRODUCT_LIMIT)

  return (
    <>
      <ul
        className="grid grid-cols-2 w-full md:grid-cols-4 gap-x-6 gap-y-8"
        data-testid="products-list"
      >
        {(categoryId || search) && !products.length && (
          <li className="col-span-full py-8" data-testid="empty-category-message">
            <p className="mb-4 text-slate-700">
              {search ? "Nenhum produto encontrado para esta busca." : "Nenhum produto encontrado nesta categoria."}
            </p>
            <InteractiveLink href="/buscar">Ver todos os produtos</InteractiveLink>
          </li>
        )}
        {products.map((p) => {
          return (
            <li key={p.id}>
              <ProductPreview product={p} region={region} />
            </li>
          )
        })}
      </ul>
      {totalPages > 1 && (
        <Pagination
          data-testid="product-pagination"
          page={page}
          totalPages={totalPages}
        />
      )}
    </>
  )
}
