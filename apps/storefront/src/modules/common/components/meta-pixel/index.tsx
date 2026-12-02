"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import {
  initializeMetaPixel,
  META_CONSENT_EVENT,
  META_CONSENT_KEY,
  trackMetaEvent,
} from "@lib/util/meta-pixel"

type ConsentChoice = "accepted" | "rejected"

export default function MetaPixel() {
  const pathname = usePathname()
  const [choice, setChoice] = useState<ConsentChoice | null>(null)
  const [showBanner, setShowBanner] = useState(false)
  const lastPage = useRef<string | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(META_CONSENT_KEY)
      if (saved === "accepted" || saved === "rejected") {
        setChoice(saved)
      } else {
        setShowBanner(true)
      }
    } catch {
      setShowBanner(true)
    }
  }, [])

  useEffect(() => {
    if (choice !== "accepted") return
    initializeMetaPixel()
    if (lastPage.current === pathname) return
    lastPage.current = pathname
    trackMetaEvent("PageView")
  }, [choice, pathname])

  useEffect(() => {
    const openPreferences = () => setShowBanner(true)
    window.addEventListener("apcm:open-cookie-settings", openPreferences)
    return () => window.removeEventListener("apcm:open-cookie-settings", openPreferences)
  }, [])

  const choose = (value: ConsentChoice) => {
    try {
      window.localStorage.setItem(META_CONSENT_KEY, value)
    } catch {
      // Keep the choice for this page view even if storage is unavailable.
    }
    if (value === "accepted") initializeMetaPixel()
    setChoice(value)
    setShowBanner(false)
    window.dispatchEvent(new Event(META_CONSENT_EVENT))
  }

  return (
    <>
      {choice && !showBanner && (
        <button
          type="button"
          onClick={() => setShowBanner(true)}
          aria-label="Abrir preferências de cookies"
          style={{
            position: "fixed",
            left: 16,
            bottom: 16,
            zIndex: 60,
            border: "1px solid #cbd5e1",
            borderRadius: 999,
            background: "#fff",
            color: "#0f172a",
            padding: "8px 12px",
            fontSize: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,.12)",
          }}
        >
          Cookies
        </button>
      )}
      {showBanner && (
        <section
          role="dialog"
          aria-label="Preferências de cookies"
          aria-modal="false"
          style={{
            position: "fixed",
            left: 16,
            right: 16,
            bottom: 16,
            zIndex: 70,
            maxWidth: 760,
            margin: "0 auto",
            border: "1px solid #cbd5e1",
            borderRadius: 12,
            background: "#fff",
            color: "#0f172a",
            padding: 20,
            boxShadow: "0 8px 28px rgba(0,0,0,.2)",
          }}
        >
          <h2 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 700 }}>
            Preferências de cookies
          </h2>
          <p style={{ margin: "0 0 16px", fontSize: 14, lineHeight: 1.5 }}>
            O Meta Pixel mede visualizações de produtos, carrinhos e compras
            para avaliar os anúncios. Ele só é ativado se você aceitar cookies
            de publicidade. Você pode alterar sua escolha pelo botão Cookies.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button
              type="button"
              onClick={() => choose("accepted")}
              style={{
                border: 0,
                borderRadius: 8,
                background: "#0866ff",
                color: "#fff",
                padding: "10px 14px",
                fontWeight: 600,
              }}
            >
              Aceitar cookies de publicidade
            </button>
            <button
              type="button"
              onClick={() => choose("rejected")}
              style={{
                border: "1px solid #94a3b8",
                borderRadius: 8,
                background: "#fff",
                color: "#0f172a",
                padding: "10px 14px",
                fontWeight: 600,
              }}
            >
              Recusar
            </button>
          </div>
        </section>
      )}
    </>
  )
}
