export type Delivery = { name: string, price: number, days?: number }
export type Estimate = {
  deliveries: Delivery[]
  pickup: boolean
  remaining: number
  progress: number
  partial: boolean
}

export function estimate(cep: string, total: number, rows: Delivery[], pickup: boolean, partial: boolean): Estimate {
  const threshold = cep === "59330000" ? 0 : cep.startsWith("59") ? 8900 : 14990
  const amount = Math.round(total * 100)
  const remaining = Math.max(0, threshold - amount) / 100
  const progress = remaining ? Math.min(99, Math.floor(100 * amount / threshold)) : 100
  const deliveries = [...rows].sort((a, b) => a.price - b.price || (a.days ?? Infinity) - (b.days ?? Infinity))
  return { deliveries, pickup, remaining, progress, partial }
}

export function deliveryDays(name: string) {
  const match = name.match(/estimativa de\s+(\d+)\s+dia/i)
  return match ? Number(match[1]) : undefined
}
