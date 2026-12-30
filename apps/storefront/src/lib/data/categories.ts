import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { getCacheOptions } from "./cookies"

export const listCategories = async (query?: Record<string, unknown>) => {
  const next = {
    ...(await getCacheOptions("categories")),
  }

  const limit = query?.limit || 100

  return sdk.client
    .fetch<{ product_categories: HttpTypes.StoreProductCategory[] }>(
      "/store/product-categories",
      {
        query: {
          fields:
            "*category_children, *parent_category, *parent_category.parent_category",
          limit,
          ...query,
        },
        next,
        cache: "force-cache",
      }
    )
    .then(({ product_categories }) => product_categories)
}

export const getCategoryByHandle = async (categoryHandle: string[]) => {
  const handle = categoryHandle[categoryHandle.length - 1]

  if (!handle || categoryHandle.length === 0) {
    return undefined
  }

  if (categoryHandle.length > 12 || new Set(categoryHandle).size !== categoryHandle.length) return undefined

  const categories = await listCategories({
    handle: categoryHandle,
    fields: "*category_children,*parent_category,+parent_category_id",
  })
  const byId = new Map(categories.map(category => [category.id, category]))
  const leaf = categories.find(category => category.handle === handle)
  if (!leaf) return undefined

  let current = leaf
  for (let i = categoryHandle.length - 2; i >= 0; i--) {
    const parent = current.parent_category_id ? byId.get(current.parent_category_id) : undefined
    if (!parent || parent.handle !== categoryHandle[i]) return undefined
    current.parent_category = parent
    current = parent
  }
  return current.parent_category_id ? undefined : leaf
}
