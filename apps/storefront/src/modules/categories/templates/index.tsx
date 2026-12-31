import { categoryBrands } from "./brands"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import InteractiveLink from "@modules/common/components/interactive-link"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { OptionValueIds } from "@lib/util/product-option-filters"

export default async function CategoryTemplate({
  category,
  brand,
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  brand?: string
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const pageNumber = Math.max(1, parseInt(page || "1", 10) || 1)
  const sort = sortBy || "created_at"

  if (!category || !countryCode) notFound()

  const fashionIds: string[] | undefined = category.handle === "ecossistema-moda" ? [] : undefined
  const pending = categoryBrands(category.id, countryCode, fashionIds).catch(error => {
    if (fashionIds) throw error
    return new Map<string, { name: string, ids: string[] }>()
  })
  if (fashionIds) await pending
  const selected = brand ? (await pending).get(brand) : undefined
  const hiddenChildren: Record<string, string[]> = {
    "ecossistema-moda": ["masculino", "feminino", "acessorios", "moda-intima"],
    masculino: ["casacos-masculinos", "acessorios-masculinos", "calcados-masculinos"],
  }
  const children = category.category_children?.filter(child => {
    if (category.handle === "feminino" && /^(vestidos?|saias?|acessórios?|calçados?|blusas?)$/i.test(child.name.trim())) return false
    return !hiddenChildren[category.handle]?.includes(child.handle)
  })
  const parents = [] as HttpTypes.StoreProductCategory[]
  const visitedParentIds = new Set<string>([category.id])

  const getParents = (current: HttpTypes.StoreProductCategory) => {
    const parent = current.parent_category
    if (!parent || visitedParentIds.has(parent.id)) {
      return
    }

    visitedParentIds.add(parent.id)
    parents.push(parent)
    getParents(parent)
  }

  getParents(category)
  parents.reverse()
  const handles = [...parents, category].map(item => encodeURIComponent(item.handle))

  return (
    <div
      className="flex flex-col small:flex-row small:items-start py-6 content-container"
      data-testid="category-container"
    >
      <aside className="mb-6 small:mr-6 small:w-56 small:shrink-0">
        <Suspense fallback={<p className="mb-4">Carregando marcas…</p>}>
          <BrandLinks pending={pending} brand={brand} sort={sort} optionValueIds={optionValueIds} />
        </Suspense>
        <RefinementList sortBy={sort} data-testid="sort-by-container" hideOptionsPicker />
      </aside>
      <div className="min-w-0 w-full">
        <div className="flex flex-row mb-8 text-2xl-semi gap-4">
          {parents &&
            parents.map((parent, index) => (
              <span key={parent.id} className="text-ui-fg-subtle">
                <LocalizedClientLink
                  className="mr-4 hover:text-black"
                  href={"/categories/" + handles.slice(0, index + 1).join("/")}
                  data-testid="sort-by-link"
                >
                  {parent.name}
                </LocalizedClientLink>
                /
              </span>
            ))}
          <h1 data-testid="category-page-title">{category.name}</h1>
        </div>
        {category.handle === "ecossistema-moda" && (
          <nav aria-label="Moda" className="mb-6 flex gap-5 font-semibold text-blue-700">
            <LocalizedClientLink href="/categories/ecossistema-moda/feminino">Feminino</LocalizedClientLink>
            <LocalizedClientLink href="/categories/ecossistema-moda/masculino">Masculino</LocalizedClientLink>
          </nav>
        )}
        {category.description && (
          <div className="mb-8 text-base-regular">
            <p>{category.description}</p>
          </div>
        )}
        {children && children.length > 0 && (
          <div className="mb-8 text-base-large">
            <ul className="grid grid-cols-1 gap-2">
              {children.map((c) => (
                <li key={c.id}>
                  <InteractiveLink href={"/categories/" + [...handles, encodeURIComponent(c.handle)].join("/")}>
                    {c.name}
                  </InteractiveLink>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Suspense
          fallback={
            <SkeletonProductGrid
              numberOfProducts={category.products?.length ?? 8}
            />
          }
        >
          <PaginatedProducts
            sortBy={sort}
            page={pageNumber}
            categoryId={category.id}
            productsIds={selected?.ids ?? fashionIds}
            orderedBrand={Boolean(selected || fashionIds)}
            countryCode={countryCode}
            optionValueIds={optionValueIds}
          />
        </Suspense>
      </div>
    </div>
  )
}

async function BrandLinks({ pending, brand, sort, optionValueIds }: {
  pending: ReturnType<typeof categoryBrands>
  brand?: string
  sort: SortOptions
  optionValueIds?: OptionValueIds
}) {
  const groups = await pending
  const selected = brand ? groups.get(brand) : undefined
  return (
    <>
        {groups.size > 0 && (
          <nav aria-label="Marcas" className="mb-6">
            <h2 className="mb-3 text-lg font-semibold text-[#071d49]">Marcas</h2>
            <div className="flex flex-wrap gap-2">
              {[["", "Todas"], ...Array.from(groups, ([key, group]) => [key, group.name]).sort((a, b) => a[1].localeCompare(b[1], "pt-BR"))].map(([key, name]) => {
                const params = new URLSearchParams({ sortBy: sort })
                if (key) params.set("marca", key)
                optionValueIds?.forEach(id => params.append("optionValueIds", id))
                const active = selected ? brand === key : !key
                return (
                  <a key={key} href={"?" + params.toString()} aria-current={active ? "page" : undefined}
                    className={"rounded-full border px-3 py-2 text-sm " + (active ? "bg-[#071d49] text-white" : "bg-white text-[#071d49]")}>
                    {name}
                  </a>
                )
              })}
            </div>
          </nav>
        )}
    </>
  )
}
