import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata = {
  title: "Termos de serviço | AM Suplementos e Vestuário",
  description: "Condições gerais de navegação, compras e atendimento na loja AM Suplementos e Vestuário.",
}

const sectionClass = "space-y-2"
const paragraphClass = "leading-7 text-slate-700"

export default function TermsOfServicePage() {
  return (
    <main className="bg-white text-slate-900">
      <article className="content-container mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">AM Suplementos e Vestuário</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Termos de serviço</h1>
        <p className="mt-5 text-base leading-7 text-slate-600">
          Condições gerais para navegar, comprar e receber atendimento pela loja online.
        </p>

        <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5" aria-labelledby="terms-seller">
          <h2 id="terms-seller" className="text-lg font-semibold">Identificação do fornecedor</h2>
          <p className={paragraphClass}>
            Apcm Comercio &amp; Serviços LTDA, nome fantasia AM Suplementos &amp; Vestuário, CNPJ 57.266.092/0001-73.
            Endereço: R. Manoel Pereira da Cruz, Casa, Jucurutu/RN, CEP 59330-000, Brasil.
          </p>
        </section>

        <div className="mt-10 space-y-8">
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Uso da loja</h2>
            <p className={paragraphClass}>
              Ao usar este site, informe dados corretos ao criar uma conta ou fazer um pedido e utilize a loja de forma
              lícita. O acesso a determinados recursos pode depender de cadastro e da disponibilidade do serviço.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Produtos, preços e disponibilidade</h2>
            <p className={paragraphClass}>
              As descrições, imagens, tamanhos, cores, preços e disponibilidade são apresentados conforme as informações
              disponíveis para cada produto e podem ser atualizados. As condições de pagamento, entrega e eventuais custos
              são informados durante a compra ou antes da confirmação do pedido. Se um item estiver indisponível ou houver
              divergência relevante, a equipe entrará em contato para orientar os próximos passos, respeitando os direitos
              do consumidor.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Pedidos, pagamento e entrega</h2>
            <p className={paragraphClass}>
              A conclusão do pedido depende das etapas apresentadas na loja, incluindo confirmação do pagamento quando
              aplicável. O prazo e as condições de entrega serão informados no processo de compra ou pela equipe. Para
              dúvidas, alterações ou suporte, use os canais da página de <LocalizedClientLink className="font-semibold text-blue-700 underline" href="/contato">Contato</LocalizedClientLink>.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Cancelamento e direitos do consumidor</h2>
            <p className={paragraphClass}>
              Os direitos garantidos pela legislação brasileira permanecem assegurados. Nas compras realizadas fora do
              estabelecimento comercial, o consumidor pode exercer o direito de arrependimento no prazo e nas condições
              previstos no Código de Defesa do Consumidor. Para iniciar uma solicitação, entre em contato com a equipe.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Privacidade e atualizações</h2>
            <p className={paragraphClass}>
              O tratamento de dados pessoais é descrito na <LocalizedClientLink className="font-semibold text-blue-700 underline" href="/privacy-policy">Política de privacidade</LocalizedClientLink>.
              Estes termos podem ser atualizados quando a loja ou seus serviços mudarem; a versão publicada nesta página
              será a referência vigente para o uso do site.
            </p>
          </section>
        </div>
      </article>
    </main>
  )
}
