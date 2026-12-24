import { Metadata } from "next"

import ImageCarousel from "@modules/home/components/image-carousel"
import ImageCarousel from "@modules/home/components/image-carousel"`r`nimport LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "AM Suplementos e Vestuário",
  description: "Moda, suplementos e beleza com atendimento pelo WhatsApp.",
}

export default async function Home() {
  return (
    <main className="bg-white">
      <section className="bg-[#111a30] text-white">
        <div className="mx-auto flex min-h-[76px] max-w-7xl flex-wrap items-center justify-center gap-4 px-4 py-3 sm:gap-6 md:px-8">
          <a href="https://wa.me/5584998388771?text=Ol%C3%A1%2C%20quero%20fazer%20um%20or%C3%A7amento%20no%20atacado" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111a30] hover:bg-slate-100">
            Orçamento no atacado
          </a>
          <span className="text-center text-xl font-bold tracking-wide sm:text-2xl">SHOPPING JUCURUTU</span>
          <LocalizedClientLink href="/store" className="rounded-full bg-[#ffd34d] px-6 py-3 text-sm font-bold text-[#111a30] hover:bg-amber-300">
            3 por R$ 150,00
          </LocalizedClientLink>
        </div>
      </section>

      <a href="https://wa.me/5584998388771?text=Ol%C3%A1%2C%20vi%20a%20oferta%20de%20Natal%20no%20site" className="block bg-[#111a30]" aria-label="Peça pelo WhatsApp: 10% de desconto, cartão em até 18 vezes e frete grátis">
        <img
          src="/images/banner-natal-2026.webp"
          alt="Neste Natal, presenteie com estilo. Faça seu pedido pelo WhatsApp. 10% de desconto, cartão em até 18 vezes e frete grátis."
          className="block h-auto w-full"
          fetchPriority="high"
        />
      </a>

      <a
        href="https://wa.me/5584998388771?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20a%20Maria%20Rica%20e%20Jo%C3%A3o%20Rico"
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden bg-[#870d3d]"
        aria-label="Maria Rica e João Rico: fale com a AM pelo WhatsApp +55 84 99838-8771"
      >
        <img
          src="/images/banner-maria-rica-whatsapp.webp"
          alt="Maria Rica Lingerie e João Rico: 10% de desconto, cartão em até 18 vezes e frete grátis"
          className="block h-auto w-full"
          loading="lazy"
          decoding="async"
        />
        <span className="absolute bottom-[3%] left-[30%] flex h-[13%] w-[43%] items-center justify-center rounded-full bg-[#870d3d] px-1 text-[clamp(10px,2.25vw,30px)] font-bold text-white sm:bottom-[4%]">
          WhatsApp +55 84 99838-8771
        </span>
      </a>

      <ImageCarousel />
      <ImageCarousel />`r`n      <section aria-label="Banners de categorias" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:px-8">
          <LocalizedClientLink href="/categories/nutricao-alimentar" className="block overflow-hidden rounded-xl">
            <img src="/images/banner-nutricao-alimentar.webp" alt="Nutrição alimentar: suplementos, vitaminas e bem-estar" className="block h-auto w-full" loading="lazy" decoding="async" />
          </LocalizedClientLink>
          <a
            href="https://wa.me/5584998388771?text=Ol%C3%A1%2C%20quero%20fazer%20um%20pedido%20de%20polpas%20de%20frutas%203%20Altos"
            className="block overflow-hidden rounded-xl"
            aria-label="3 Altos Polpas de Frutas: peça pelo WhatsApp"
          >
            <img
              src="/images/banner-3altos-contato.png"
              alt="3 Altos Polpas de Frutas. Contato: Alessio Medeiros, Jucurutu, RN. WhatsApp +55 84 99838-8771."
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </a>
          <LocalizedClientLink href="/categories/cosmeticos" className="block overflow-hidden rounded-xl">
            <img src="/images/banner-mary-kay.webp" alt="Mary Kay: cosméticos e beleza" className="block h-auto w-full" loading="lazy" decoding="async" />
          </LocalizedClientLink>
          <LocalizedClientLink href="/categories/ecossistema-moda" className="block overflow-hidden rounded-xl">
            <img src="/images/banner-moda.webp" alt="Moda masculina e feminina: explore a coleção" className="block h-auto w-full" loading="lazy" decoding="async" />
          </LocalizedClientLink>
        </div>
      </section>
    </main>
  )
}
