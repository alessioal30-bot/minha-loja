import { redirect } from "next/navigation"

type Params = {
  params: Promise<{
    countryCode: string
  }>
}

export default async function StorePage({ params }: Params) {
  const { countryCode } = await params

  // Send the legacy store URL to the current category landing page.
  redirect(`/${countryCode}/categories/ecossistema-moda/masculino`)
}
