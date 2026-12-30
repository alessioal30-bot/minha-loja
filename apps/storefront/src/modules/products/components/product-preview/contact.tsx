"use client"

import { useParams } from "next/navigation"

export default function Contact({ title, handle, expanded = false }: { title: string, handle: string, expanded?: boolean }) {
  const { countryCode } = useParams<{ countryCode: string }>()
  const message = expanded ? "Olá! Qual é o preço e a disponibilidade do " + title + "?" : "Olá! Gostaria de consultar " + title + "."
  const url = "https://wa.me/5584998388771?text="

  return (
    <a
      href={url + encodeURIComponent(message)}
      onClick={event => {
        const link = location.origin + "/" + countryCode + "/products/" + encodeURIComponent(handle)
        event.currentTarget.href = url + encodeURIComponent(message + " " + link)
      }}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Consultar " + title + " no WhatsApp"}
      className={expanded ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white px-3 py-2 text-sm font-semibold text-white" : "grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-white text-white transition hover:scale-105"}
      style={{ background: "radial-gradient(circle at 35% 20%, #75f676, #089f38 55%, #006524)", boxShadow: "0 2px 4px #0004, inset 0 -3px 4px #004c24" }}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 fill-current">
        <path d="M16.01 3.2A12.7 12.7 0 0 0 5.08 22.36L3.4 28.5l6.3-1.65A12.7 12.7 0 1 0 16.01 3.2Zm0 23.1c-1.93 0-3.83-.52-5.48-1.5l-.4-.24-3.74.98 1-3.64-.26-.42a10.36 10.36 0 1 1 8.88 4.82Zm5.69-7.76c-.31-.16-1.84-.91-2.13-1.02-.28-.1-.49-.16-.7.16-.2.31-.8 1.02-.98 1.23-.18.2-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.53-.93-.83-1.55-1.85-1.73-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.7-.96-2.33-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.05-1.07 2.56s1.1 2.98 1.25 3.19c.16.2 2.17 3.31 5.27 4.64.74.32 1.32.52 1.77.66.74.23 1.42.2 1.95.12.59-.09 1.84-.75 2.1-1.48.26-.72.26-1.33.18-1.47-.08-.13-.28-.21-.59-.36Z" />
      </svg>
      {expanded && <span>Consultar no WhatsApp</span>}
    </a>
  )
}
