import { redirect } from "next/navigation"

type Props = {
  params: Promise<{ countryCode: string }>
}

export default async function Home({ params }: Props) {
  const { countryCode } = await params
  redirect(`https://apcmcomercioesrvltda.com.br/${countryCode}`)
}
