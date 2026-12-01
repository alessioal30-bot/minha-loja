import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"
import MetaPixel from "@modules/common/components/meta-pixel"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="pt" data-mode="light" suppressHydrationWarning>
      <body>
        <MetaPixel />
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
