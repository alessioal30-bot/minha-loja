import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  {
    href: "/categories/farmaceuticos",
    title: "Farmacêuticos",
    image: "/images/farmaceuticos-luvas-mascaras.webp",
    alt: "Luvas, máscaras e itens farmacêuticos",
  },
  {
    href: "/categories/cosmeticos",
    title: "Cosméticos",
    image: "/images/banner-mary-kay.webp",
    alt: "Cosméticos e cuidados com a beleza",
  },
  {
    href: "/categories/nutricao-alimentar",
    title: "Nutrição Alimentar",
    image: "/images/nutricao-comida-suplementos-vitaminas.webp",
    alt: "Alimentos, suplementos e nutrição",
  },
  {
    href: "/categories/ecossistema-moda",
    title: "Ecossistema Moda",
    image: "/images/banner-moda.webp",
    alt: "Moda masculina e feminina",
  },
]

export default function CategoryHighlights() {
  return (
    <section aria-labelledby="home-categories-title" className="bg-[#f7f8fb] px-4 py-12 sm:py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">Conheça a loja</p>
            <h2 id="home-categories-title" className="mt-2 text-2xl font-bold text-[#111a30] sm:text-3xl">
              Explore nossas categorias
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <LocalizedClientLink
              key={category.href}
              href={category.href}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-200 shadow-sm"
            >
              <img
                src={category.image}
                alt={category.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081225]/90 via-[#081225]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-xl font-semibold">{category.title}</h3>
                <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-white/90">
                  Ver categoria <span aria-hidden="true">→</span>
                </span>
              </div>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}
