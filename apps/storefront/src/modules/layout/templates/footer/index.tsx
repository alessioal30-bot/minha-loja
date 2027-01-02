import LocalizedClientLink from "@modules/common/components/localized-client-link"

const linkClass = "text-sm text-slate-300 transition hover:text-white"

export default function Footer() {
  return (
    <footer className="mt-12 w-full border-t border-slate-700 bg-[#111a30] text-white">
      <div className="content-container mx-auto grid w-full gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <LocalizedClientLink href="/" className="inline-flex items-center gap-3">
            <img src="/logo.webp" alt="AM Suplementos e Vestuário" width={56} height={56} className="h-14 w-14 rounded bg-white p-1 object-contain" />
            <span className="max-w-48 text-base font-bold uppercase tracking-wide">AM Suplementos e Vestuário</span>
          </LocalizedClientLink>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Moda, beleza e nutrição alimentar com atendimento em Jucurutu e região.
          </p>
        </div>

        <nav aria-label="Links da loja">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider">Navegue</h2>
          <ul className="flex flex-col gap-3">
            <li><LocalizedClientLink href="/store" className={linkClass}>Todos os produtos</LocalizedClientLink></li>
            <li><LocalizedClientLink href="/parcerias" className={linkClass}>Central de Parcerias</LocalizedClientLink></li>
            <li><LocalizedClientLink href="/store/farmaceuticos" className={linkClass}>Farmacêuticos</LocalizedClientLink></li>
            <li><LocalizedClientLink href="/store/cosmeticos" className={linkClass}>Cosméticos</LocalizedClientLink></li>
            <li><LocalizedClientLink href="/categories/nutricao-alimentar" className={linkClass}>Nutrição Alimentar</LocalizedClientLink></li>
            <li><LocalizedClientLink href="/moda-intima" className={linkClass}>Moda Íntima por Marca</LocalizedClientLink></li>
            <li><LocalizedClientLink href="/categories/ecossistema-moda" className={linkClass}>Ecossistema Moda</LocalizedClientLink></li>
          </ul>
        </nav>

        <nav aria-label="Atendimento">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider">Atendimento</h2>
          <ul className="flex flex-col gap-3">
            <li><LocalizedClientLink href="/contato" className={linkClass}>Fale conosco</LocalizedClientLink></li>
            <li><a href="https://wa.me/5584998388771" target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp: +55 84 99838-8771</a></li>
            <li><a href="https://wa.me/558496130844" target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp: +55 84 9613-0844</a></li>
            <li><LocalizedClientLink href="/account" className={linkClass}>Minha conta</LocalizedClientLink></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider">Acompanhe</h2>
          <a href="https://www.instagram.com/alessiomsuplementos/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Instagram @alessiomsuplementos
          </a>
          <p className="mt-6 text-xs leading-5 text-slate-400">
            AM Suplementos e Vestuário · Jucurutu, RN<br />
            CNPJ: 57.266.092/0001-73
          </p>
          <nav className="mt-5 flex flex-col gap-3" aria-label="Informações legais">
            <LocalizedClientLink href="/privacy-policy" className={linkClass}>
              Política de privacidade
            </LocalizedClientLink>
            <LocalizedClientLink href="/terms-of-service" className={linkClass}>
              Termos de serviço
            </LocalizedClientLink>
          </nav>
        </div>
      </div>
      <section className="content-container mx-auto px-4 pb-6 md:px-8" aria-labelledby="footer-partners">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 id="footer-partners" className="text-xs font-semibold uppercase tracking-wider text-slate-300">Nossos parceiros</h2>
          <label className="cursor-pointer text-xs text-slate-400">
            <input type="checkbox" className="am-partner-pause mr-2 accent-white" />
            Pausar carrossel
          </label>
        </div>
        <div className="am-partner-viewport overflow-hidden">
          <div className="am-partner-track flex w-max items-center">
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={copy !== 0}>
                {[
                  ["crosby.jpg", "Crosby"],
                  ["mapada-mina.jpg", "Mapa da Mina"],
                  ["mary-kay.jpg", "Mary Kay"],
                  ["par-perfeito.jpg", "Par Perfeito"],
                  ["portal-do-vale.jpg", "Portal do Vale"],
                  ["schalk-jucurutu.jpg", "Schalk Jucurutu"],
                ].map(([file, partner]) => (
                  <a key={file} tabIndex={copy ? -1 : 0} href={
                    file === "crosby.jpg" ? "/br/marcas/crosby" :
                    file === "mary-kay.jpg" ? "/br/marcas/mary-kay" :
                    file === "schalk-jucurutu.jpg" ? "/br/marcas/schalk" :
                    "https://wa.me/5584998388771?text=" + encodeURIComponent("Olá! Quero conhecer os produtos de " + partner)
                  } className="flex h-16 w-32 shrink-0 items-center justify-center rounded border border-slate-700 bg-white px-3 py-2">
                    <img src={`/images/patrocinadores/${file}`} alt={partner} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes am-partner-marquee { from { transform: translateX(0); } to { transform: translateX(-25%); } }
          .am-partner-track { animation: am-partner-marquee 12s linear infinite; }
          @media (hover: hover) and (pointer: fine) {
            .am-partner-viewport:hover .am-partner-track { animation-play-state: paused; }
          }
          section:has(.am-partner-pause:checked) .am-partner-track { animation-play-state: paused; }
        `}</style>
      </section>
      <div className="border-t border-white/10">
        <p className="content-container mx-auto px-4 py-4 text-xs text-slate-400 md:px-8">
          © AM Suplementos e Vestuário. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
