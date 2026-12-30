import { Metadata } from "next"

import { getBaseURL } from "@lib/util/env"
import Footer from "@modules/layout/templates/footer"
import Nav from "@modules/layout/templates/nav"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function PageLayout(props: { params: Promise<{ countryCode: string }>, children: React.ReactNode }) {
  return (
    <>
      <Nav countryCode={(await props.params).countryCode} />
      {props.children}
      <Footer />
      <div className="h-20 md:hidden" />
    </>
  )
}
