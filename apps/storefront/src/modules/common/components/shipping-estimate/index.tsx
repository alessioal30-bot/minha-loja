"use client"

import { useState } from "react"
import { quoteShipping, refreshLowerPrice } from "./action"
import type { Estimate } from "./estimate"

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

export default function ShippingEstimate({ variant, product = false }: { variant?: string, product?: boolean }) {
  const [cep, setCep] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<Estimate>()
  const [offer, setOffer] = useState<{ line: string, previous: number, lower: number }>()
  const rows = result?.deliveries ?? []
  const fastest = Math.min(...rows.map(d => d.days ?? Infinity))
  const valid = /^(?!00)\d{8}$/.test(cep)

  async function submit() {
    if (busy) return
    if (!valid) {
      setError("Informe um CEP válido com 8 dígitos.")
      return
    }
    setOffer(undefined)
    setError("")
    setResult(undefined)
    setBusy(true)
    try {
      const data = await quoteShipping(cep, variant)
      if ("error" in data) {
        if (data.line && data.lower && data.previous) {
          setOffer({ line: data.line, lower: data.lower, previous: data.previous })
        } else setError(data.error)
      }
      else setResult(data)
    } catch {
      setError("Sem resposta. Tente novamente ou consulte no checkout.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-[#071d49]" aria-label="Simulador de frete">
      <div className="font-semibold">Calcule o frete</div>
      {product && !variant ? <p>Selecione uma opção disponível para consultar a entrega.</p> : (
        <>
          <p className="mb-2 text-xs">{product ? "Estimativa para 1 unidade" : "Estimativa para o carrinho"}</p>
          <div className="flex flex-wrap gap-2">
            <input aria-label="CEP de entrega" inputMode="numeric" placeholder="00000-000" maxLength={9}
              className="min-w-0 flex-1 rounded-lg border border-blue-200 bg-white px-2 py-2 text-base"
              disabled={busy} value={cep.replace(/^(\d{5})(\d+)/, "$1-$2")}
              onChange={e => {
                setOffer(undefined)
                setCep(e.target.value.replace(/\D/g, "").slice(0, 8))
                setResult(undefined)
                setError("")
              }}
              onKeyDown={e => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  void submit()
                }
              }} />
            <button type="button" onClick={submit} disabled={busy}
              className="rounded-lg bg-[#003dcc] px-3 py-2 font-semibold text-white disabled:opacity-60">
              {busy ? "Cotando…" : "Calcular frete"}
            </button>
          </div>
          <div aria-live="polite">
            {offer && <div className="mt-2">
              <p>O preço baixou de {money(offer.previous)} para {money(offer.lower)}. Atualize o carrinho para calcular o frete.</p>
              <button type="button" disabled={busy} className="mt-2 rounded-lg bg-[#003dcc] px-3 py-2 text-white" onClick={async () => {
                setBusy(true)
                try {
                  if (await refreshLowerPrice(offer.line, offer.previous, offer.lower)) {
                    window.location.reload()
                    return
                  }
                } catch {
                  // Keep the cart visible if the server cannot confirm the change.
                }
                setError("Confira o carrinho e tente novamente.")
                setOffer(undefined)
                setBusy(false)
              }}>Atualizar preço</button>
            </div>}
            {error && <p className="mt-2 text-red-800">{error}</p>}
            {result && (
              <div className="mt-3 space-y-2">
                {rows.length > 0 && (result.remaining > 0 || rows.some(d => d.price === 0)) && (
                  <div>
                    <p className="text-xs font-semibold">{result.remaining > 0
                      ? "Faltam " + money(result.remaining) + " para frete grátis pelo PAC, onde disponível."
                      : "Você ganhou frete grátis!"}</p>
                    <div role="progressbar" aria-label="Progresso para frete grátis" aria-valuenow={result.progress}
                      className="mt-2 h-2 overflow-hidden rounded-full bg-blue-100">
                      <div className="h-full rounded-full bg-[#003dcc]" style={{ width: result.progress + "%" }} />
                    </div>
                  </div>
                )}
                {rows.map(d => (
                  <div key={d.name} className="rounded-lg bg-white p-2">
                    <div className="flex flex-wrap justify-between gap-1 font-semibold">
                      <span>{d.name}</span><span>{d.price === 0 ? "Grátis" : money(d.price)}</span>
                    </div>
                    {d.days !== undefined && <p className="text-xs">Estimativa de {d.days} {d.days === 1 ? "dia útil" : "dias úteis"} com preparo</p>}
                    {rows.length > 1 && <div className="flex flex-wrap gap-2 text-xs font-semibold text-blue-800">
                      {d.price === rows[0].price && <span>Menor preço</span>}
                      {d.days === fastest && rows.every(r => r.days !== undefined) && <span>Mais rápido</span>}
                    </div>}
                  </div>
                ))}
                {result.pickup && <p className="text-xs font-semibold">Retirada grátis em Jucurutu</p>}
                {(!rows.length || result.partial) && <p className="text-xs">Não foi possível cotar {rows.length ? "todas as opções" : "a entrega"}. Confira o CEP ou tente novamente.</p>}
                <p className="text-xs">Confirme o prazo e o valor ao finalizar a compra.</p>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}
