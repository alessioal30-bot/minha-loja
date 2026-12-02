"use client"

export const META_PIXEL_ID = "4015164978705302"
export const META_CONSENT_KEY = "apcm-meta-marketing-consent"
export const META_CONSENT_EVENT = "apcm:meta-consent-updated"
export const META_PIXEL_READY_EVENT = "apcm:meta-pixel-ready"

type MetaPixelCommand =
  | [command: "init", pixelId: string]
  | [command: "track", eventName: string, parameters?: Record<string, unknown>]

type MetaPixelFunction = ((...args: MetaPixelCommand) => void) & {
  callMethod?: (...args: MetaPixelCommand) => void
  queue?: MetaPixelCommand[]
  loaded?: boolean
  push?: MetaPixelFunction
  version?: string
}

declare global {
  interface Window {
    fbq?: MetaPixelFunction
    _fbq?: MetaPixelFunction
  }
}

/** The catalog feed uses the variant SKU as the item's content ID. */
export function getMetaCatalogContentId(
  productId?: string | null,
  variantSku?: string | null,
  variantCount = 1
) {
  const sku = variantSku?.trim()
  if (sku) return sku
  return variantCount === 1 ? productId?.trim() || undefined : undefined
}

export function hasMetaMarketingConsent() {
  try {
    return window.localStorage.getItem(META_CONSENT_KEY) === "accepted"
  } catch {
    return false
  }
}

export function initializeMetaPixel() {
  if (typeof window === "undefined" || window.fbq) return

  const queue: MetaPixelCommand[] = []
  const fbq = ((...args: MetaPixelCommand) => {
    if (fbq.callMethod) {
      fbq.callMethod(...args)
    } else {
      queue.push(args)
    }
  }) as MetaPixelFunction

  fbq.queue = queue
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = "2.0"
  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement("script")
  script.async = true
  script.id = "meta-pixel-script"
  script.src = "https://connect.facebook.net/pt_BR/fbevents.js"
  document.head.appendChild(script)

  fbq("init", META_PIXEL_ID)
  window.dispatchEvent(new Event(META_PIXEL_READY_EVENT))
}

export function trackMetaEvent(
  eventName: string,
  parameters: Record<string, unknown> = {}
) {
  if (!hasMetaMarketingConsent() || !window.fbq) return false
  window.fbq("track", eventName, parameters)
  return true
}
