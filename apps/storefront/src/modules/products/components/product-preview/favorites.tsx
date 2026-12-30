"use client"

import { Heart } from "lucide-react"
import { useSyncExternalStore } from "react"
import Link from "@modules/common/components/localized-client-link"

type Entry = { title: string, handle: string, thumbnail?: string | null }
const key = "am-favorites-v1"

function snapshot() {
  try {
    return localStorage.getItem(key) || "[]"
  } catch {
    return "[]"
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh)
  window.addEventListener(key, refresh)
  return () => {
    window.removeEventListener("storage", refresh)
    window.removeEventListener(key, refresh)
  }
}

function useFavorites(): Entry[] {
  const data = useSyncExternalStore(subscribe, snapshot, () => "[]")
  try {
    const entries = JSON.parse(data)
    return Array.isArray(entries) ? entries.filter(item => typeof item?.handle === "string" && typeof item.title === "string") : []
  } catch {
    return []
  }
}

export function Favorite({ product: { title, handle, thumbnail } }: { product: Entry }) {
  const items = useFavorites()
  const saved = items.some(item => item.handle === handle)

  function toggle() {
    const next = saved ? items.filter(item => item.handle !== handle) : [...items, { title, handle, thumbnail }]
    try {
      localStorage.setItem(key, JSON.stringify(next))
      window.dispatchEvent(new Event(key))
    } catch {
      window.alert("Não foi possível salvar os favoritos neste navegador.")
    }
  }

  return (
    <button type="button" aria-pressed={saved} aria-label={"Favoritar " + title} onClick={toggle} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#0033cc]">
      <Heart size={20} fill={saved ? "currentColor" : "none"} />
    </button>
  )
}

export default function Favorites() {
  const items = useFavorites()
  return (
    <section className="content-container py-10">
      <h1 className="mb-5 text-3xl font-bold">Favoritos</h1>
      {!items.length && <p className="mb-4">Toque no coração de um produto para salvá-lo neste navegador.</p>}
      <ul className="mb-6 grid gap-4 md:grid-cols-2">
        {items.map(item => (
          <li key={item.handle} className="relative rounded-xl border p-3 pr-16">
            <Link href={"/products/" + encodeURIComponent(item.handle)} className="flex items-center gap-4">
              {item.thumbnail && <img src={item.thumbnail} alt="" className="h-20 w-20 rounded-lg object-cover" />}
              {item.title}
            </Link>
            <Favorite product={item} />
          </li>
        ))}
      </ul>
      <Link href="/buscar" className="font-semibold text-blue-700">Ver todos os produtos →</Link>
    </section>
  )
}
