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

  const variants = (
    Array.isArray(product.variants) ? product.variants : []
  ).filter((variant): variant is VariantWithPrice => {
    return !!variant && typeof variant === "object"
  })

  const cheapestPrice = () => {
    const cheapestVariant = variants
      .filter((variant) => {
        const amount = variant.calculated_price?.calculated_amount
        return Number.isFinite(amount)
      })
      .sort((a, b) => {
        return (
          (a.calculated_price?.calculated_amount ?? 0) -
          (b.calculated_price?.calculated_amount ?? 0)
        )
      })[0]

    return getPricesForVariant(cheapestVariant)
  }

  const variantPrice = () => {
    if (!variantId) {
      return null
    }

    const variant = variants.find(
      (v) => v.id === variantId || v.sku === variantId
    )

    return getPricesForVariant(variant)
  }

  return {
    product,
    cheapestPrice: cheapestPrice(),
    variantPrice: variantPrice(),
  }
}
