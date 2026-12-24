import { Metadata } from "next"

import ImageCarousel from "@modules/home/components/image-carousel"
import CategoryHighlights from "@modules/home/components/category-highlights"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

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

      <CategoryHighlights />

      <section aria-label="Campanha Mary Kay" className="w-full bg-white">
        <a href="https://wa.me/558499893205?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20Mary%20Kay">
          <img
            src="/images/banner-mary-kay.webp"
            alt="Mary Kay: conheça os produtos de beleza e fale com a consultora pelo WhatsApp."
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </a>
      </section>

      <section aria-label="Campanha de nutrição alimentar" className="w-full bg-white">
        <a href="/categories/nutricao-alimentar">
          <img
            src="/images/banner-nutricao-alimentar.webp"
            alt="Nutrição alimentar: suplementos e produtos para saúde, energia e bem-estar."
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </a>
      </section>

      <section aria-label="Campanha de moda" className="w-full bg-white">
        <a href="/categories/ecossistema-moda">
          <img
            src="/images/banner-moda.webp"
            alt="Moda masculina e feminina: elegância, conforto e estilo."
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </a>
      </section>

      <section aria-label="Missis Moda — moda íntima" className="w-full bg-white">
        <a href="/categories/ecossistema-moda/moda-intima">
          <img
            src="/images/banner-missis-moda.png"
            alt="Missis Moda: conforto que acompanha você. Moda íntima."
            className="block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </a>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 bg-[#9f3040] px-4 py-3 text-sm font-medium text-white">
          <span>Fale com a Missis Moda:</span>
          <a href="https://wa.me/5584998388771" className="underline underline-offset-2">WhatsApp +55 84 99838-8771</a>
          <a href="https://wa.me/558496130844" className="underline underline-offset-2">WhatsApp +55 84 9613-0844</a>
        </div>
      </section>

      <ImageCarousel />
    </main>
  )
}
