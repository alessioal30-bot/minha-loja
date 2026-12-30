import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  {
    "title": "Farmacêuticos",
    "href": "/categories/farmaceuticos",
    "image": "/images/farmaceuticos-luvas-mascaras.webp"
  },
  {
    "title": "Cosméticos",
    "href": "/categories/cosmeticos",
    "image": "/images/banner-mary-kay.webp"
  },
  {
    "title": "Nutrição Alimentar",
    "href": "/categories/nutricao-alimentar",
    "image": "/images/nutricao-comida-suplementos-vitaminas.webp"
  },
  {
    "title": "Moda",
    "href": "/categories/ecossistema-moda",
    "image": "/images/am-shopping/moda-verde.jpg"
  },
  {
    "title": "Moda Íntima",
    "href": "/moda-intima",
    "image": "/images/banner-missis-moda.webp"
  },
  {
    "title": "Acessórios",
    "href": "/categories/ecossistema-moda/acessorios",
    "image": "/images/am-shopping/orient-yn6ss030.jpg"
  }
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
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <LocalizedClientLink
              key={category.href}
              href={category.href}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-200 shadow-sm"
            >
              <img
                src={category.image}

                alt=""
                className={category.title === "Moda"
                  ? "absolute -top-[1%] -left-[42%] h-auto w-[184%] max-w-none"
                  : "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081225]/90 via-[#081225]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <h3 className="text-base font-semibold leading-tight">{category.title}</h3>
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
