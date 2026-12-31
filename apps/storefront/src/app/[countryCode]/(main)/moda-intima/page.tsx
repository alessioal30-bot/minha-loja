import SizeStock from "@modules/products/components/size-stock"
import { sdk } from "@lib/config"
import { getRegion } from "@lib/data/regions"
import type { HttpTypes } from "@medusajs/types"
const products = [
  {
    "name": "Calça marry poliamida",
    "ref": "1012",
    "price": "26,76",
    "sizes": "P, M, G, GG",
    "index": 0
  },
  {
    "name": "Calça marry cotton",
    "ref": "1010",
    "price": "26,76",
    "sizes": "P, M, G, GG",
    "index": 1
  },
  {
    "name": "Calça viés poliamida",
    "ref": "527",
    "price": "19,80",
    "sizes": "P, M, G, GG",
    "index": 2
  },
  {
    "name": "Calça viés cotton",
    "ref": "512",
    "price": "20,46",
    "sizes": "P, M, G, GG",
    "index": 3
  },
  {
    "name": "Calça DL poliamida",
    "ref": "010",
    "price": "25,50",
    "sizes": "P, M, G, GG",
    "index": 4
  },
  {
    "name": "Calça DT poliamida",
    "ref": "802",
    "price": "25,50",
    "sizes": "P, M, G, GG",
    "index": 5
  },
  {
    "name": "Calça fioduplo poliamida",
    "ref": "547",
    "price": "20,50",
    "sizes": "P, M, G, GG",
    "index": 6
  },
  {
    "name": "Calça Luara poliamida",
    "ref": "548",
    "price": "29,80",
    "sizes": "P, M, G, GG",
    "index": 7
  },
  {
    "name": "Calça simples em cotton",
    "ref": "517",
    "price": "23,30",
    "sizes": "P, M, G, GG",
    "index": 8
  },
  {
    "name": "Calça cós em cotton",
    "ref": "507",
    "price": "24,66",
    "sizes": "P, M, G, GG",
    "index": 9
  },
  {
    "name": "Calça Liebe poliamida",
    "ref": "539",
    "price": "24,20",
    "sizes": "P, M, G, GG",
    "index": 10
  },
  {
    "name": "Calça modeladora",
    "ref": "521",
    "price": "47,50",
    "sizes": "P, M, G",
    "index": 11
  },
  {
    "name": "Calça pala em cotton",
    "ref": "543",
    "price": "25,30",
    "sizes": "P, M, G, GG",
    "index": 12
  },
  {
    "name": "Calça Lorena poliamida",
    "ref": "524",
    "price": "24,80",
    "sizes": "M, G, GG",
    "index": 13
  },
  {
    "name": "Calça Bianca poliamida",
    "ref": "221",
    "price": "20,68",
    "sizes": "Tamanho único",
    "index": 14
  },
  {
    "name": "Calça Sofia em renda",
    "ref": "540",
    "price": "24,00",
    "sizes": "P, M, G",
    "index": 15
  },
  {
    "name": "Calça fio dobrão",
    "ref": "23100",
    "price": "69,80",
    "sizes": "P, M, G, GG",
    "index": 16
  },
  {
    "name": "Calça Malu poliamida",
    "ref": "536",
    "price": "21,44",
    "sizes": "P, M, G",
    "index": 17
  },
  {
    "name": "Sutiã soft",
    "ref": "13134",
    "price": "85,80",
    "sizes": "P, M, G, GG",
    "index": 18
  },
  {
    "name": "Sutiã com bojo Paty",
    "ref": "151118",
    "price": "78,52",
    "sizes": "P, M, G, GG",
    "index": 19
  },
  {
    "name": "Sutiã TQC duplo",
    "ref": "13192",
    "price": "118,80",
    "sizes": "M, G, GG",
    "index": 20
  },
  {
    "name": "Sutiã plus com renda",
    "ref": "931104",
    "price": "119,80",
    "sizes": "48, 50, 52",
    "index": 21
  },
  {
    "name": "Sutiã cotton",
    "ref": "601",
    "price": "23,40",
    "sizes": "M, G, GG",
    "index": 22
  },
  {
    "name": "Sutiã plus reforçado",
    "ref": "919102",
    "price": "100,96",
    "sizes": "48, 50, 52",
    "index": 23
  },
  {
    "name": "Sutiã decote profundo",
    "ref": "131403",
    "price": "78,00",
    "sizes": "P, M, G, GG",
    "index": 24
  },
  {
    "name": "Sutop Loren",
    "ref": "13127",
    "price": "85,54",
    "sizes": "P, M, G, GG",
    "index": 25
  },
  {
    "name": "Sutiã de amamentação",
    "ref": "111132",
    "price": "69,80",
    "sizes": "M, G, GG",
    "index": 26
  },
  {
    "name": "Top TQC",
    "ref": "100013",
    "price": "83,40",
    "sizes": "P, M, G, GG",
    "index": 27
  },
  {
    "name": "Sutiã Inácia",
    "ref": "617",
    "price": "73,20",
    "sizes": "P, M, G",
    "index": 28
  },
  {
    "name": "Short segunda pele",
    "ref": "26100",
    "price": "53,68",
    "sizes": "P, M, G, GG",
    "index": 29
  },
  {
    "name": "Conjunto Lígia",
    "ref": "2044",
    "price": "90,00",
    "sizes": "P, M, G, GG",
    "index": 30
  },
  {
    "name": "Conjunto tradicional",
    "ref": "300016",
    "price": "97,40",
    "sizes": "P, M, G, GG",
    "index": 31
  },
  {
    "name": "Conjunto meia taça",
    "ref": "300015",
    "price": "116,00",
    "sizes": "P, M, G, GG",
    "index": 32
  },
  {
    "name": "Conjunto esponjado",
    "ref": "1505",
    "price": "116,00",
    "sizes": "P, M, G, GG",
    "index": 33
  },
  {
    "name": "Conjunto 1901",
    "ref": "1901",
    "price": "90,00",
    "sizes": "P, M, G, GG",
    "index": 34
  },
  {
    "name": "Conjunto 2075",
    "ref": "2075",
    "price": "95,00",
    "sizes": "P, M, G, GG",
    "index": 35
  },
  {
    "name": "Conjunto 1199",
    "ref": "1199",
    "price": "90,00",
    "sizes": "P, M, G, GG",
    "index": 36
  },
  {
    "name": "Conjunto renda sem bojo",
    "ref": "300004",
    "price": "90,00",
    "sizes": "P, M, G, GG",
    "index": 37
  },
  {
    "name": "Cueca box adulto poliamida",
    "ref": "414",
    "price": "35,90",
    "sizes": "P, M, G, GG",
    "index": 38
  },
  {
    "name": "Cueca box adulto cotton",
    "ref": "410",
    "price": "37,40",
    "sizes": "P, M, G, GG",
    "index": 39
  },
  {
    "name": "Cueca cós adulto cotton",
    "ref": "401",
    "price": "22,80",
    "sizes": "P, M, G, GG",
    "index": 40
  },
  {
    "name": "Cueca adulto simples",
    "ref": "405",
    "price": "16,20",
    "sizes": "P, M, G, GG",
    "index": 41
  },
  {
    "name": "Short pijama adulto",
    "ref": "021",
    "price": "40,00",
    "sizes": "P, M, G, GG",
    "index": 42
  },
  {
    "name": "Pijama masculino adulto",
    "ref": "720",
    "price": "84,00",
    "sizes": "P, M, G, GG",
    "index": 43
  },
  {
    "name": "Pijama masculino longo",
    "ref": "730",
    "price": "125,80",
    "sizes": "P, M, G, GG",
    "index": 44
  },
  {
    "name": "Babydoll Zara",
    "ref": "1915",
    "price": "70,80",
    "sizes": "PP, P, M, G",
    "index": 45
  },
  {
    "name": "Babydoll americano",
    "ref": "1525",
    "price": "139,80",
    "sizes": "P, M, G, GG",
    "index": 46
  },
  {
    "name": "Babydoll poliamida Kelly",
    "ref": "1991",
    "price": "75,90",
    "sizes": "P, M, G",
    "index": 47
  },
  {
    "name": "Babydoll Raisia",
    "ref": "819",
    "price": "70,00",
    "sizes": "P, M, G, GG",
    "index": 48
  },
  {
    "name": "Babydoll alça fina",
    "ref": "905",
    "price": "67,66",
    "sizes": "P, M, G, GG",
    "index": 49
  },
  {
    "name": "Babydoll alça larga",
    "ref": "915",
    "price": "67,66",
    "sizes": "P, M, G, GG",
    "index": 50
  },
  {
    "name": "Babydoll em suede",
    "ref": "979",
    "price": "69,80",
    "sizes": "P, M, G, GG",
    "index": 51
  },
  {
    "name": "Shortdoll",
    "ref": "948",
    "price": "62,60",
    "sizes": "P, M, G",
    "index": 52
  },
  {
    "name": "Babydoll Vitória",
    "ref": "1920",
    "price": "78,60",
    "sizes": "PP, P, M, G",
    "index": 53
  },
  {
    "name": "Babydoll Suzy",
    "ref": "1927",
    "price": "78,60",
    "sizes": "PP, P, M, G",
    "index": 54
  },
  {
    "name": "Babydoll liganete divino",
    "ref": "4001",
    "price": "79,80",
    "sizes": "P, M, G, GG",
    "index": 55
  },
  {
    "name": "Camisola Kelly",
    "ref": "019",
    "price": "97,60",
    "sizes": "P, M, G, GG",
    "index": 56
  },
  {
    "name": "Camisola Raisia",
    "ref": "822",
    "price": "97,60",
    "sizes": "P, M, G",
    "index": 57
  },
  {
    "name": "Camisola alça fina",
    "ref": "801",
    "price": "66,86",
    "sizes": "P, M, G, GG",
    "index": 58
  },
  {
    "name": "Camisola alça larga",
    "ref": "809",
    "price": "66,86",
    "sizes": "P, M, G, GG",
    "index": 59
  },
  {
    "name": "Camisola de botão",
    "ref": "813",
    "price": "79,10",
    "sizes": "P, M, G, GG",
    "index": 60
  },
  {
    "name": "Sobretudo poliamida",
    "ref": "199",
    "price": "80,00",
    "sizes": "Não informado",
    "index": 61
  },
  {
    "name": "Pijama longo adulto",
    "ref": "955",
    "price": "126,00",
    "sizes": "P, M, G",
    "index": 62
  },
  {
    "name": "Pijama alça fina",
    "ref": "958",
    "price": "120,00",
    "sizes": "P, M, G",
    "index": 63
  },
  {
    "name": "Camisola liganete divino",
    "ref": "4007",
    "price": "97,60",
    "sizes": "P, M, G, GG",
    "index": 64
  },
  {
    "name": "Camisola Zara",
    "ref": "1935",
    "price": "97,60",
    "sizes": "P, M",
    "index": 65
  },
  {
    "name": "Calça infantil PV",
    "ref": "206",
    "price": "12,00",
    "sizes": "PP, P, M, G, GG",
    "index": 66
  },
  {
    "name": "Calça infantil cotton",
    "ref": "212",
    "price": "12,90",
    "sizes": "P, M, G, GG",
    "index": 67
  },
  {
    "name": "Sutiã menina moça",
    "ref": "208",
    "price": "14,50",
    "sizes": "M, G",
    "index": 68
  },
  {
    "name": "Babydoll infantil",
    "ref": "722",
    "price": "47,40",
    "sizes": "P, M, G",
    "index": 69
  },
  {
    "name": "Pijama infantil feminino",
    "ref": "709",
    "price": "55,40",
    "sizes": "PP, P, M, G, GG",
    "index": 70
  },
  {
    "name": "Pijama infantil masculino",
    "ref": "708",
    "price": "55,40",
    "sizes": "PP, P, M, G, GG",
    "index": 71
  },
  {
    "name": "Pijama infantil curto",
    "ref": "707",
    "price": "53,80",
    "sizes": "P, M, G, GG",
    "index": 72
  },
  {
    "name": "Cueca infantil PV",
    "ref": "302",
    "price": "12,50",
    "sizes": "PP, P, M, G",
    "index": 73
  },
  {
    "name": "Cueca box infantil cotton",
    "ref": "411",
    "price": "20,40",
    "sizes": "PP, P, M, G",
    "index": 74
  },
  {
    "name": "Cueca box infantil poliamida",
    "ref": "312",
    "price": "19,40",
    "sizes": "PP, P, M, G",
    "index": 75
  }
] as const

import Contact from "@modules/products/components/product-preview/contact"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const imageRows = [5, 5, 5, 4]

export default async function ModaIntimaPage({ params }: { params: Promise<{ countryCode: string }> }) {
  const { countryCode } = await params
  const stock = new Map<string, HttpTypes.StoreProduct["variants"]>()
  try {
    const region = await getRegion(countryCode)
    if (region) {
      const result = await sdk.client.fetch<{ products: HttpTypes.StoreProduct[] }>("/store/products", {
        query: {
          handle: products.map(product => "missis-moda-" + product.ref),
          limit: 100,
          region_id: region.id,
          fields: "id,handle,variants.id,variants.title,variants.manage_inventory,+variants.inventory_quantity",
        },
        cache: "force-cache",
        next: { revalidate: 30 },
      })
      for (const item of result.products) stock.set(item.handle, item.variants)
    }
  } catch {
    console.warn("Estoque da Missis indisponível")
  }
  return (
    <main className="content-container py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Moda íntima por marca</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Missis Moda</h1>
        <p className="mt-3 max-w-3xl text-slate-600">Consulte referências, tamanhos e valores do catálogo. As fotos preservam as variações de cor; confirme cores e disponibilidade pelo WhatsApp.</p>
        <p className="mt-2 text-sm text-slate-500">Valores e tamanhos transcritos do catálogo varejo enviado.</p>
      </header>
      <nav aria-label="Marcas de moda íntima" className="mb-8 flex flex-wrap gap-3 rounded-xl border border-slate-200 p-4">
        <LocalizedClientLink href="/marcas/missis-moda" prefetch={false} className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Missis Moda</LocalizedClientLink>
        <LocalizedClientLink href="/marcas/maria-rica-joao-rico" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-600">Maria Rica</LocalizedClientLink>
      </nav>
      <section aria-label="Produtos Missis Moda" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => {
          const sheet = Math.floor(product.index / 20) + 1
          const pos = product.index % 20
          const row = Math.floor(pos / 4)
          const col = pos % 4
          const image = "/images/missis-moda/sheet-" + String(sheet).padStart(2, "0") + ".webp"
          const handle = "missis-moda-" + product.ref
          const href = "/products/" + handle
          return (
            <article key={product.ref} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <LocalizedClientLink href={href} prefetch={false} className="block">
                <div role="img" aria-label={"Foto de " + product.name + "; confira as cores visíveis na imagem"} className="aspect-[4/5] bg-no-repeat" style={{ backgroundImage: "url(" + image + ")", backgroundSize: "400% " + imageRows[sheet - 1] * 100 + "%", backgroundPosition: (col / 3 * 100) + "% " + (row / (imageRows[sheet - 1] - 1) * 100) + "%" }} />
              </LocalizedClientLink>
              <div className="space-y-2 p-3 sm:p-4">
                <h2 className="font-semibold leading-snug text-slate-900"><LocalizedClientLink href={href} prefetch={false}>{product.name}</LocalizedClientLink></h2>
                <p className="text-sm text-slate-600">Ref. {product.ref}</p>
                <SizeStock handle={handle} variants={stock.get(handle)} />
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <LocalizedClientLink href={href} prefetch={false} className="font-bold text-slate-900 sm:text-lg">R$ {product.price}</LocalizedClientLink>
                  <Contact title={product.name + " – ref. " + product.ref} handle={handle} />
                </div>
                <p className="text-xs text-slate-500">Cores conforme foto; confirme disponibilidade.</p>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}
