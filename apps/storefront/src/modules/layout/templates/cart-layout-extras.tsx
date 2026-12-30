import { listCartOptions, retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import CartMismatchBanner from "@modules/layout/components/cart-mismatch-banner"
import FreeShippingPriceNudge from "@modules/shipping/components/free-shipping-price-nudge"

export default async function CartLayoutExtras() {
  try {
    const [customer, cart] = await Promise.all([retrieveCustomer(), retrieveCart()])

    if (!cart) return null

    let shippingOptions: Awaited<ReturnType<typeof listCartOptions>>["shipping_options"] = []
    try {
      const { shipping_options } = await listCartOptions()
      shippingOptions = shipping_options
    } catch (error) {
      console.error("[storefront] Failed to load cart shipping options", error)
    }

    return (
      <>
        {customer && <CartMismatchBanner customer={customer} cart={cart} />}
        <FreeShippingPriceNudge
          variant="popup"
          cart={cart}
          shippingOptions={shippingOptions}
        />
      </>
    )
  } catch (error) {
    console.error("[storefront] Failed to load optional cart layout extras", error)
    return null
  }
}
