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

  const parentCategoryFields = Array.from(
    { length: Math.max(categoryHandle.length - 1, 1) },
    (_, index) => `*${Array(index + 1).fill("parent_category").join(".")}`
  )

  const next = {
    ...(await getCacheOptions("categories")),
  }

  return sdk.client
    .fetch<HttpTypes.StoreProductCategoryListResponse>(
      `/store/product-categories`,
      {
        query: {
          fields: ["*category_children", ...parentCategoryFields].join(", "),
          handle,
        },
        next,
        cache: "force-cache",
      }
    )
    .then(({ product_categories }) =>
      product_categories.find((category) => {
        const path: string[] = []
        let current: HttpTypes.StoreProductCategory | null | undefined = category

        const visitedIds = new Set<string>()
        while (current) {
          if (visitedIds.has(current.id)) {
            break
          }
          visitedIds.add(current.id)
          path.unshift(current.handle)
          current = current.parent_category
        }

        return path.join("/") === categoryHandle.join("/")
      })
    )
    .catch((error) => {
      console.error("[storefront] getCategoryByHandle failed", {
        handle: categoryHandle.join("/"),
        message: error instanceof Error ? error.message : String(error),
      })
      throw error
    })
}
