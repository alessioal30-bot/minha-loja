import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata = {
  title: "Política de privacidade | AM Suplementos e Vestuário",
  description: "Como a AM Suplementos e Vestuário trata os dados pessoais usados na loja e no atendimento.",
}

const sectionClass = "space-y-2"
const paragraphClass = "leading-7 text-slate-700"

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white text-slate-900">
      <article className="content-container mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">AM Suplementos e Vestuário</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Política de privacidade</h1>
        <p className="mt-5 text-base leading-7 text-slate-600">
          Esta página explica como tratamos dados pessoais usados na loja e no atendimento.
        </p>

        <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5" aria-labelledby="privacy-controller">
          <h2 id="privacy-controller" className="text-lg font-semibold">Identificação da empresa</h2>
          <p className={paragraphClass}>
            Apcm Comercio &amp; Serviços LTDA, nome fantasia AM Suplementos &amp; Vestuário, CNPJ 57.266.092/0001-73.
            Endereço: R. Manoel Pereira da Cruz, Casa, Jucurutu/RN, CEP 59330-000, Brasil.
          </p>
        </section>

        <div className="mt-10 space-y-8">
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Dados tratados</h2>
            <p className={paragraphClass}>
              Conforme a forma de uso da loja, podemos tratar dados informados em cadastro, contato ou pedido, como nome,
              e-mail, telefone, endereço de entrega e informações necessárias para atender e acompanhar a compra. A loja
              também utiliza dados técnicos e cookies necessários ao funcionamento de sessão, região e carrinho.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Finalidades</h2>
            <p className={paragraphClass}>
              Usamos esses dados para manter a loja, responder mensagens, processar e acompanhar pedidos, organizar a
              entrega, prestar suporte, proteger contas e cumprir obrigações legais. Dados de pagamento são tratados pelos
              meios de pagamento escolhidos, conforme as informações apresentadas durante a compra.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Compartilhamento e conservação</h2>
            <p className={paragraphClass}>
              Quando necessário para as finalidades acima, dados podem ser compartilhados com prestadores que apoiam a
              hospedagem, o pagamento, a comunicação e a entrega. São mantidos pelo período necessário às finalidades do
              tratamento e às obrigações aplicáveis.
            </p>
          </section>
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold">Seus direitos e contato</h2>
            <p className={paragraphClass}>
              Você pode solicitar confirmação de tratamento, acesso, correção e outros direitos previstos na legislação
              de proteção de dados. Para enviar uma solicitação, escreva para
              {" "}<a className="font-semibold text-blue-700 underline" href="mailto:apcm@apcmcomercioesrvltda.com.br">apcm@apcmcomercioesrvltda.com.br</a>
              {" "}ou fale com a equipe pela página de <LocalizedClientLink className="font-semibold text-blue-700 underline" href="/contato">Contato</LocalizedClientLink>.
            </p>
          </section>
        </div>
      </article>
    </main>
  )
}
