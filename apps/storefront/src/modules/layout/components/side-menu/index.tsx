"use client"

import { Popover } from "@headlessui/react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const items = [
  ["Início", "/"],
  ["Farmacêuticos", "/categories/farmaceuticos"],
  ["Cosméticos", "/categories/cosmeticos"],
  ["Nutrição Alimentar", "/categories/nutricao-alimentar"],
  ["Moda", "/categories/ecossistema-moda"],
  ["Moda Íntima", "/moda-intima"],
  ["Acessórios", "/categories/ecossistema-moda/acessorios"],
  ["Ofertas", "/#ofertas"],
  ["Atacado e empresas", "/#ofertas"],
  ["Favoritos", "/favoritos"],
  ["Contato", "/contato"],
  ["Minha conta", "/account"],
  ["Carrinho", "/cart"],
] as const

export default function SideMenu() {
  return (
    <Popover className="relative flex items-center">
      {({ close }) => (
        <>
          <Popover.Button
            aria-label="Abrir menu"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>Menu</span>
          </Popover.Button>
          <Popover.Panel className="fixed inset-x-0 top-16 z-[60] h-[calc(100dvh-4rem)] max-w-sm overflow-y-auto border-r border-slate-200 bg-white p-5 text-slate-900 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">AM Suplementos e Vestuário</p>
              <Popover.Button aria-label="Fechar menu" className="rounded-md p-2 text-2xl leading-none hover:bg-slate-100">×</Popover.Button>
            </div>
            <nav aria-label="Menu principal">
              <ul className="flex flex-col divide-y divide-slate-100">
                {items.map(([label, href]) => (
                  <li key={label}>
                    <LocalizedClientLink
                      href={href}
                      onClick={close}
                      className="block rounded-md px-3 py-3 text-base font-medium hover:bg-blue-50 hover:text-blue-700"
                    >
                      {label}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </nav>
          </Popover.Panel>
        </>
      )}
    </Popover>
  )
}
