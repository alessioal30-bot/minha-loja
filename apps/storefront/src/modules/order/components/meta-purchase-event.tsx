"use client"

import { useEffect } from "react"
import {
  META_CONSENT_EVENT,
  META_CONSENT_KEY,
  META_PIXEL_READY_EVENT,
  trackMetaEvent,
} from "@lib/util/meta-pixel"

type MetaPurchaseItem = { id: string; quantity: number }

type MetaPurchaseEventProps = {
  orderId: string
  items: MetaPurchaseItem[]
  value: number
  currency: string
}

export default function MetaPurchaseEvent({
  orderId,
  items,
  value,
  currency,
}: MetaPurchaseEventProps) {
  useEffect(() => {
    const sendPurchase = () => {
      if (!items.length || !window.fbq) return

      try {
        if (window.localStorage.getItem(META_CONSENT_KEY) !== "accepted") return
        const key = "apcm-meta-purchase-" + orderId
        if (window.sessionStorage.getItem(key)) return
        const sent = trackMetaEvent("Purchase", {
          content_ids: items.map((item) => item.id),
          content_type: "product",
          contents: items,
          value,
          currency,
        })
        if (sent) window.sessionStorage.setItem(key, "sent")
      } catch {
        return
      }
    }

    sendPurchase()
    window.addEventListener(META_CONSENT_EVENT, sendPurchase)
    window.addEventListener(META_PIXEL_READY_EVENT, sendPurchase)
    return () => {
      window.removeEventListener(META_CONSENT_EVENT, sendPurchase)
      window.removeEventListener(META_PIXEL_READY_EVENT, sendPurchase)
    }
  }, [orderId, items, value, currency])

  return null
}
