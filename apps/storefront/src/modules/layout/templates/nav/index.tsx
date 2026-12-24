import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import { Suspense } from "react"

const navLink = "whitespace-nowrap text-[13px] text-slate-800 transition hover:text-blue-700"

export default function Nav() {
  return (
    <div className="sticky top-0 z-50 bg-white">
      <header className="border-b border-slate-200 bg-white text-slate-900">
        <nav className="content-container flex min-h-[64px] items-center justify-between gap-5 px-4 text-sm md:px-6">
          <div className="flex items-center gap-3 xl:hidden">
            <SideMenu />
            <LocalizedClientLink href="/" aria-label="AM Suplementos e Vestuário">
              <img src="/logo.webp" alt="AM" width={48} height={48} className="h-12 w-12 object-contain" />
            </LocalizedClientLink>
          </div>

          <LocalizedClientLink href="/" aria-label="AM Suplementos e Vestuário" className="hidden shrink-0 lg:block">
            <img src="/logo.webp" alt="AM" width={48} height={48} className="h-12 w-12 object-contain" />
          </LocalizedClientLink>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-5 xl:flex">
            <LocalizedClientLink className={navLink} href="/store/farmaceuticos">Farmacêuticos</LocalizedClientLink>
            <LocalizedClientLink className={navLink} href="/store/cosmeticos">Cosméticos</LocalizedClientLink>
            <LocalizedClientLink className={navLink} href="/categories/nutricao-alimentar">Nutrição Alimentar</LocalizedClientLink>
            <LocalizedClientLink className={navLink} href="/categories/ecossistema-moda">Ecossistema Moda</LocalizedClientLink>
            <LocalizedClientLink className={navLink} href="/categories/ecossistema-moda">Acessórios</LocalizedClientLink>
            <LocalizedClientLink className={navLink} href="/moda-intima">Moda Íntima</LocalizedClientLink>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <LocalizedClientLink className="hidden whitespace-nowrap rounded-md bg-blue-50 px-3 py-2 text-xs font-medium text-slate-800 transition hover:bg-blue-100 md:inline-flex" href="/store">
              Cotação p/ empresa ou Atacado
            </LocalizedClientLink>
            <LocalizedClientLink className="hidden whitespace-nowrap text-[13px] text-slate-800 hover:text-blue-700 sm:inline-flex" href="/account">Conta</LocalizedClientLink>
            <Suspense fallback={<LocalizedClientLink className="whitespace-nowrap text-[13px] text-slate-800" href="/cart">Cart (0)</LocalizedClientLink>}>
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
