import { HttpTypes } from "@medusajs/types"
import { getPercentageDiff } from "./get-percentage-diff"
import { convertToLocale } from "./money"

type VariantWithPrice = HttpTypes.StoreProductVariant & {
  calculated_price?: {
    calculated_amount: number
    original_amount: number
    currency_code: string
    calculated_price?: {
      price_list_type?: string | null
    } | null
  }
}

export const getPricesForVariant = (variant?: VariantWithPrice | null) => {
  const calculatedPrice = variant?.calculated_price

  if (
    !calculatedPrice ||
    !Number.isFinite(calculatedPrice.calculated_amount) ||
    !calculatedPrice.currency_code
  ) {
    return null
  }

  const calculatedAmount = calculatedPrice.calculated_amount
  const originalAmount = Number.isFinite(calculatedPrice.original_amount)
    ? calculatedPrice.original_amount
    : calculatedAmount

  try {
    return {
      calculated_price_number: calculatedAmount,
      calculated_price: convertToLocale({
        amount: calculatedAmount,
        currency_code: calculatedPrice.currency_code,
      }),
      original_price_number: originalAmount,
      original_price: convertToLocale({
        amount: originalAmount,
        currency_code: calculatedPrice.currency_code,
      }),
      currency_code: calculatedPrice.currency_code,
      price_type: calculatedPrice.calculated_price?.price_list_type ?? "default",
      percentage_diff:
        originalAmount > 0
          ? getPercentageDiff(originalAmount, calculatedAmount)
          : "0",
    }
  } catch {
    // A malformed price should hide the price, not break its product page.
    return null
  }
}

export function getProductPrice({
  product,
  variantId,
}: {
  product: HttpTypes.StoreProduct
  variantId?: string
}) {
  if (!product || !product.id) {
    throw new Error("No product provided")
  }

  const cheapestPrice = () => {
    if (!product || !product.variants?.length) {
      return null
    }

    const cheapestVariant = (product.variants as VariantWithPrice[])
      .filter((v) => !!v.calculated_price)
      .sort((a, b) => {
        return (
          (a.calculated_price?.calculated_amount ?? 0) -
          (b.calculated_price?.calculated_amount ?? 0)
        )
      })[0]

    return getPricesForVariant(cheapestVariant)
  }

  const variantPrice = () => {
    if (!product || !variantId) {
      return null
    }

    const variant = product.variants?.find(
      (v) => v.id === variantId || v.sku === variantId
    ) as VariantWithPrice | undefined

    if (!variant) {
      return null
    }

    return getPricesForVariant(variant)
  }

  return {
    product,
    cheapestPrice: cheapestPrice(),
    variantPrice: variantPrice(),
  }
}
