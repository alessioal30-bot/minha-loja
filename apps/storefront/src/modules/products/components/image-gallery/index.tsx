import { HttpTypes } from "@medusajs/types"
import { Container } from "@modules/common/components/ui"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const safeImages = Array.isArray(images) ? images.filter(Boolean) : []

  return (
    <div className="flex items-start relative">
      <div className="flex flex-col flex-1 small:mx-16 gap-y-4">
        {safeImages.map((image, index) => {
          return (
            <Container
              key={image.id}
              className="relative aspect-[29/34] w-full overflow-hidden bg-ui-bg-subtle"
              id={image.id}
            >
              {!!image.url && (
                <img
                  src={image.url}
                  fetchPriority={index <= 2 ? "high" : "auto"}
                  loading={index <= 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full rounded-rounded object-cover"
                  alt={`Product image ${index + 1}`}
                />
              )}
            </Container>
          )
        })}
      </div>
    </div>
  )
}

export default ImageGallery
