import { Clock3, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react"

const contacts = [
  {
    name: "WhatsApp 0844",
    display: "+55 84 9613-0844",
    number: "558496130844",
    description: "Fale com a equipe pelo primeiro número de atendimento.",
    tone: "emerald",
  },
  {
    name: "WhatsApp 8771",
    display: "+55 84 99838-8771",
    number: "5584998388771",
    description: "Use este número como outra opção de contato com a AM.",
    tone: "blue",
  },
]

export default function ContactPage() {
  return (
    <main className="bg-gradient-to-br from-rose-50 via-white to-amber-50 text-slate-900">
      <div className="content-container py-12 md:py-16">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">AM Suplementos e Vestuário</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Entre em contato</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Escolha um dos nossos números e fale com a equipe pelo WhatsApp.
          </p>
        </header>
        <section aria-label="Atendimento pelo WhatsApp" className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          {contacts.map((contact) => {
            const message = encodeURIComponent("Olá! Vim pelo site da AM e gostaria de informações.")
            const color = contact.tone === "emerald"
              ? { card: "border-emerald-200 bg-emerald-50/70", icon: "bg-emerald-600", button: "bg-emerald-600 hover:bg-emerald-700" }
              : { card: "border-blue-200 bg-blue-50/70", icon: "bg-blue-600", button: "bg-blue-600 hover:bg-blue-700" }
            return (
              <article key={contact.number} className={`rounded-2xl border-2 p-6 shadow-lg shadow-slate-900/5 ${color.card}`}>
                <div className="flex items-start gap-4">
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md ${color.icon}`}>
                    <MessageCircle aria-hidden="true" size={28} />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold">{contact.name}</h2>
                    <p className="mt-1 text-slate-600">{contact.description}</p>
                    <p className="mt-2 font-semibold text-slate-800">{contact.display}</p>
                  </div>
                </div>
                <a href={`https://wa.me/${contact.number}?text=${message}`} target="_blank" rel="noopener noreferrer" className={`mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold text-white shadow-md transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${color.button}`}>
                  <PhoneCall aria-hidden="true" size={18} />
                  Falar pelo WhatsApp
                </a>
              </article>
            )
          })}
        </section>
        <section className="mx-auto mt-10 max-w-5xl rounded-2xl bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8" aria-labelledby="other-contact-title">
          <h2 id="other-contact-title" className="text-center text-2xl font-bold sm:text-3xl">Outras formas de contato</h2>
          <div className="mt-8 grid gap-8 text-center sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-700 text-white"><MapPin aria-hidden="true" size={26} /></span>
              <h3 className="mt-3 font-bold">Localização</h3>
              <p className="mt-1 text-sm text-slate-600">Jucurutu, Rio Grande do Norte</p>
              <a className="mt-2 text-sm font-semibold text-blue-700 underline underline-offset-4" href="https://www.google.com/maps/search/?api=1&query=Jucurutu%2C%20RN%2C%20Brasil" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a>
            </div>
            <div className="flex flex-col items-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white"><Mail aria-hidden="true" size={26} /></span>
              <h3 className="mt-3 font-bold">E-mail</h3>
              <a className="mt-1 break-all text-sm text-slate-600 hover:text-blue-700" href="mailto:apcm@apcmcomercioesrvltda.com.br">apcm@apcmcomercioesrvltda.com.br</a>
            </div>
            <div className="flex flex-col items-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white"><Clock3 aria-hidden="true" size={26} /></span>
              <h3 className="mt-3 font-bold">Atendimento</h3>
              <p className="mt-1 text-sm text-slate-600">Envie sua mensagem por um dos WhatsApps. A equipe responderá assim que possível.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
