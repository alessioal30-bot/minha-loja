"use server"

import { sdk } from "@lib/config"
import { getCartId, getAuthHeaders } from "@lib/data/cookies"
import { getRegion } from "@lib/data/regions"
import { deliveryDays, estimate, type Delivery, type Estimate } from "./estimate"

type Line = { id?: string, product_id?: string, is_custom_price?: boolean, unit_price?: number, variant_id: string, quantity: number }
type Cart = {
  id: string
  region_id: string
  currency_code: string
  item_total: number
  items: Line[]
  payment_collection?: unknown
  completed_at?: string
  customer_id?: string
  discount_total?: number
  shipping_methods?: unknown[]
  promotions?: { code?: string }[]
}
type Option = { id: string, name: string, price_type: string, amount?: number }
type Result = { error: string, lower?: number, line?: string, previous?: number } | Estimate
const unavailable = { error: "Não foi possível cotar agora. Confira o CEP ou tente novamente no checkout." }
const cache = new Map<string, { until: number, result: Promise<Result> }>()
let active = 0

async function calculate(cep: string, region: string, items: Line[], original?: Cart): Promise<Result> {
  // Never change the shopper's address, shipping method, cart cookie or payment session.
  const { cart } = await sdk.client.fetch<{ cart: Cart }>("/store/carts", {
    method: "POST",
    cache: "no-store",
    body: {
      region_id: region,
      items,
      shipping_address: { country_code: "br", postal_code: cep },
      metadata: { am_shipping_estimate: true },
      ...(original?.promotions?.length ? {
        promo_codes: original.promotions.map(p => p.code).filter(Boolean)
      } : {})
    }
  })
  if (cart.currency_code !== "brl" || !Number.isFinite(cart.item_total) || cart.item_total < 0) return unavailable
  if (original && Math.round(100 * original.item_total) !== Math.round(100 * cart.item_total)) {
    const line = original.items[0]
    if (eligible(original) && cart.discount_total === 0 && cart.items?.length === 1 && cart.items[0].quantity === 1 && cart.items[0].variant_id === line.variant_id &&
        cart.item_total > 0 && cart.item_total < original.item_total) {
      return { error: "O preço desta peça baixou.", previous: original.item_total, lower: cart.item_total, line: line.id }
    }
    return { error: "Para considerar os descontos do seu carrinho, consulte a entrega no checkout." }
  }
  const { shipping_options: options } = await sdk.client.fetch<{ shipping_options: Option[] }>(
    "/store/shipping-options", { query: { cart_id: cart.id }, cache: "no-store" }
  )
  const pickup = options.some(o => o.price_type === "flat" && o.amount === 0 && /retirada/i.test(o.name))
  const rows: Delivery[] = []
  let partial = false
  for (const o of options) {
    if (o.price_type !== "calculated") continue
    const name = o.name.split(/\s+[–—-]\s+/)[0]
    try {
      const { shipping_option } = await sdk.client.fetch<{ shipping_option: Option }>(
        "/store/shipping-options/" + o.id + "/calculate",
        { method: "POST", body: { cart_id: cart.id, data: {} }, cache: "no-store" }
      )
      const price = shipping_option.amount
      if (typeof price !== "number" || !Number.isFinite(price) || price < 0) throw Error()
      rows.push({ name, price, days: deliveryDays(o.name) })
    } catch {
      partial = true
    }
  }
  if (!rows.length && !pickup) return unavailable
  return estimate(cep, cart.item_total, rows, pickup, partial)
}

export async function quoteShipping(cep: string, variant?: string): Promise<Result> {
  if (typeof cep !== "string" || !/^(?!00)\d{8}$/.test(cep)) return { error: "Informe um CEP válido com 8 dígitos." }
  try {
    let cart: Cart | undefined
    let items: Line[]
    let region: string | undefined
    if (variant !== undefined) {
      if (typeof variant !== "string" || !/^variant_[a-zA-Z0-9_-]{1,90}$/.test(variant)) return unavailable
      items = [{ variant_id: variant, quantity: 1 }]
      region = (await getRegion("br"))?.id
    } else {
      const id = await getCartId()
      if (!id || !/^cart_[a-zA-Z0-9_-]+$/.test(id)) return unavailable
      cart = (await sdk.client.fetch<{ cart: Cart }>("/store/carts/" + id, {
        headers: await getAuthHeaders(),
        query: { fields: "id,region_id,currency_code,item_total,discount_total,completed_at,customer_id,*payment_collection,*shipping_methods,*items,*promotions" },
        cache: "no-store"
      })).cart
      region = cart.region_id
      items = cart.items.map(({ variant_id, quantity }) => ({ variant_id, quantity }))
    }
    if (!region || !items.length || items.some(i => !i.variant_id || !Number.isInteger(i.quantity) || i.quantity < 1)) return unavailable
    const key = JSON.stringify([cep, region, items, cart?.id, cart?.item_total, cart?.promotions?.map(p => p.code)])
    const now = Date.now()
    const prior = cache.get(key)
    if (prior && prior.until > now) return await prior.result
    if (active >= 2) return { error: "Muitas consultas no momento. Tente novamente em alguns segundos." }
    cache.forEach((entry, k) => {
      if (entry.until <= now) cache.delete(k)
    })
    if (cache.size >= 100) cache.delete(cache.keys().next().value as string)
    active++
    const result = calculate(cep, region, items, cart).catch(() => unavailable).finally(() => { active-- })
    cache.set(key, { result, until: now + 60000 })
    const answer = await result
    if ("error" in answer || answer.partial) cache.delete(key)
    return answer
  } catch {
    return unavailable
  }
}

function eligible(cart: Cart) {
  const line = cart.items?.[0]
  return cart.currency_code === "brl" && !cart.completed_at && !cart.customer_id &&
    !cart.payment_collection && !cart.shipping_methods?.length && !cart.promotions?.length &&
    cart.discount_total === 0 && cart.items?.length === 1 && line?.quantity === 1 &&
    line.is_custom_price === false && line.unit_price === cart.item_total && !!line.id
}

export async function refreshLowerPrice(lineId: string, previous: number, lower: number) {
  try {
    const id = await getCartId()
    if (!id || !/^cart_[a-zA-Z0-9_-]+$/.test(id) || !(lower > 0 && lower < previous)) return false
    const headers = await getAuthHeaders()
    const path = "/store/carts/" + id
    const { cart } = await sdk.client.fetch<{ cart: Cart }>(path, {
      headers, query: { fields: "id,region_id,currency_code,item_total,discount_total,completed_at,customer_id,*payment_collection,*shipping_methods,*items,*promotions" }, cache: "no-store"
    })
    if (!eligible(cart) || cart.item_total !== previous || cart.items[0].id !== lineId) return false
    const item = cart.items[0]
    if (!item.product_id) return false
    const { products } = await sdk.client.fetch<{ products: { variants: {
      id: string, calculated_price?: { calculated_amount?: number }
    }[] }[] }>("/store/products", {
      headers, cache: "no-store",
      query: { id: item.product_id, region_id: cart.region_id, fields: "*variants.calculated_price" }
    })
    const price = products[0]?.variants.find(v => v.id === item.variant_id)?.calculated_price?.calculated_amount
    if (price !== lower) return false
    const updated = await sdk.client.fetch<{ cart: Cart }>(path + "/line-items/" + lineId, {
      method: "POST", headers, body: { quantity: item.quantity }, cache: "no-store"
    })
    return updated.cart.item_total === lower && updated.cart.items[0]?.id === lineId
  } catch {
    return false
  }
}
