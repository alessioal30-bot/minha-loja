import { redirect } from "next/navigation"

type Params = {
  params: Promise<{
    countryCode: string
  }>
}

export default async function StorePage({ params }: Params) {
  const { countryCode } = await params

  redirect(`/${countryCode}/categories/ecossistema-moda/masculino`)
}
