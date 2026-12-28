import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import Product from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  try {
    const region = await getRegion(countryCode)

    if (!region) {
      return null
    }

    const queryParams: HttpTypes.StoreProductListParams = {
      region_id: region.id,
      is_giftcard: false,
    }
    if (product.collection_id) {
      queryParams.collection_id = [product.collection_id]
    }
    const tags = Array.isArray(product.tags) ? product.tags : []
    if (tags.length) {
      queryParams.tag_id = tags.map((tag) => tag.id).filter(Boolean) as string[]
    }

    const { response } = await listProducts({ queryParams, countryCode })
    const products = response.products.filter(
      (responseProduct) => responseProduct.id !== product.id
    )

    if (!products.length) {
      return null
    }

    return (
      <div className="product-page-constraint">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-base-regular text-gray-600 mb-6">
            Produtos relacionados
          </span>
          <p className="text-2xl-regular text-ui-fg-base max-w-lg">
            Você também pode gostar destes produtos.
          </p>
        </div>

        <ul className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 gap-x-6 gap-y-8">
          {products.map((relatedProduct) => (
            <li key={relatedProduct.id}>
              <Product region={region} product={relatedProduct} />
            </li>
          ))}
        </ul>
      </div>
    )
  } catch (error) {
    console.error("[storefront] Related products unavailable", {
      productId: product.id,
      message: error instanceof Error ? error.message : String(error),
    })
    return null
  }
}
