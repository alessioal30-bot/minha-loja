import SizeStock from "@modules/products/components/size-stock"
import { isQuoteOnly } from "@lib/util/quote-only"
import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Contact from "./contact"
import { Favorite } from "./favorites"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({ product })
  const href = "/products/" + product.handle

  return (
    <article data-testid="product-wrapper" className="relative h-full rounded-xl border border-slate-100 bg-white p-1.5 shadow-sm sm:p-3">
      <LocalizedClientLink href={href} className="group block">
        <Thumbnail thumbnail={product.thumbnail} images={product.images} size="square" isFeatured={isFeatured} />
        <Text className="mt-2 min-h-10 text-sm font-medium text-[#071d49]" data-testid="product-title">{product.title}</Text>
      </LocalizedClientLink>
      <SizeStock handle={product.handle} variants={product.variants} />
          <Favorite product={{ title: product.title, handle: product.handle, thumbnail: product.thumbnail }} />
      <div className="mt-1 flex flex-wrap items-center justify-between gap-1">
        <LocalizedClientLink href={href} className="flex flex-col font-bold text-[#071d49]">
          {isQuoteOnly(product.handle) ? "Preço sob consulta" : cheapestPrice ? <PreviewPrice price={cheapestPrice} /> : "Consultar"}
        </LocalizedClientLink>
        <Contact title={product.title} handle={product.handle} />
      </div>
    </article>
  )
}
