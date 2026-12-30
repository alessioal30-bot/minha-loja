import Link from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import { Search, User, Home, LayoutGrid, Heart } from "lucide-react"

export default function Nav({ countryCode }: { countryCode: string }) {
  return (
    <>
      <div className="bg-[#071d49] py-1.5 text-center text-xs font-bold tracking-[0.28em] text-white">SHOPPING JUCURUTU</div>
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white text-[#071d49]">
        <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-2 md:grid-cols-[auto_auto_1fr_auto_auto] md:gap-6">
          <SideMenu />
          <Link href="/" aria-label="AM Multimarcas" className="flex flex-col items-center text-[10px] font-bold tracking-[0.22em]">
            <img src="/logo.webp" width="52" height="52" alt="" className="h-11 w-14 object-contain md:h-14" />
            MULTIMARCAS
          </Link>
          <form action={"/" + countryCode + "/buscar"} role="search" className="col-span-3 row-start-2 flex min-w-0 items-center rounded-full bg-gradient-to-r from-sky-50 to-[#b9e3ff] pl-4 md:col-span-1 md:row-start-auto">
            <input aria-label="Buscar na loja" type="search" name="q" placeholder="Buscar na loja" maxLength={100} className="min-w-0 flex-1 border-0 bg-transparent py-3 text-base placeholder:text-[#071d49]" />
            <button aria-label="Buscar" className="rounded-full bg-[#0033cc] px-5 py-3 text-white"><Search size={21} /></button>
          </form>
          <Link href="/account" className="hidden flex-col items-center text-sm md:flex"><User />Conta</Link>
          <div className="justify-self-end text-xs md:text-sm"><CartButton /></div>
        </nav>
      </header>
      <nav aria-label="Navegação rápida" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t bg-white py-3 text-center text-xs text-[#071d49] md:hidden">
        <Link href="/"><Home className="mx-auto mb-1" />Início</Link>
        <Link href="/#categorias"><LayoutGrid className="mx-auto mb-1" />Categorias</Link>
        <Link href="/favoritos"><Heart className="mx-auto mb-1" />Favoritos</Link>
        <Link href="/account"><User className="mx-auto mb-1" />Conta</Link>
      </nav>
    </>
  )
}
