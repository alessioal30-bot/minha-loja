import { HttpTypes } from "@medusajs/types"
import ProductActions from "@modules/products/components/product-actions"

/**
 * Uses the product already loaded for the page to render its purchase controls.
 * The page response already includes region-calculated variant prices.
 */
export default function ProductActionsWrapper({
  product,
  region,
}: {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
}) {
  if (!product?.id) {
    return null
  }

  return <ProductActions product={product} region={region} />
}
