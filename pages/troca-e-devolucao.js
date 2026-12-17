import Layout from '../components/layout';
import SEO from '../components/SEO';
import Link from 'next/link';
import { whatsappLink } from '../components/whatsapp';

export default function TrocaDevolucaoPage() {
  return (
    <Layout>
      <SEO
        title="Troca e Devolução"
        description="Como funcionam troca, devolução e direito de arrependimento nas compras atendidas pela Mel, Própolis & Cia, com entrega realizada pelo parceiro."
        path="/troca-e-devolucao"
      />
      <main className="min-h-screen bg-[var(--bg)]">
        <section className="py-20 border-b border-[var(--border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Link href="/" className="text-[var(--muted)] hover:text-[var(--accent-light)] text-sm transition-colors">
              ← Voltar ao site
            </Link>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--fg)] mt-6 mb-6">
              Troca e Devolução
            </h1>
            <div className="space-y-6 text-[var(--muted)] text-[15px] leading-7">
              <p>
                As compras são atendidas pela <strong className="text-[var(--fg)]">Mel, Própolis &amp; Cia</strong> pelo
                WhatsApp, e a entrega é realizada pelo nosso parceiro (loja.mel.com.br), conforme
                disponibilidade e local. Frete, prazo e condições de entrega são confirmados na
                conversa antes da conclusão do pedido.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">Direito de arrependimento</h2>
              <p>
                Em compras realizadas fora do estabelecimento comercial, você pode desistir da
                compra em até <strong className="text-[var(--fg)]">7 dias corridos</strong> contados do recebimento do
                produto, conforme o art. 49 do Código de Defesa do Consumidor. Para exercer esse
                direito, fale conosco pelo WhatsApp dentro do prazo, informando o pedido e o produto.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">Produto com defeito ou avaria</h2>
              <p>
                Se o produto chegar com defeito, avaria, lacre violado ou diferente do pedido,
                avise pelo WhatsApp assim que receber, se possível com foto da embalagem e do
                produto. Analisaremos o caso e orientaremos a troca, o reenvio ou a devolução,
                conforme a situação e as regras do parceiro responsável pela entrega.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">Condições da devolução</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>O produto deve ser devolvido na embalagem original, sem uso indevido.</li>
                <li>Por segurança alimentar, produtos abertos ou consumidos só são aceitos em caso de defeito constatado.</li>
                <li>As instruções de postagem/devolução e a responsabilidade pelo frete de retorno são informadas no atendimento, conforme o motivo da devolução e a legislação aplicável.</li>
                <li>Confirmado o recebimento e a condição do produto, o reembolso é feito pelo mesmo meio de pagamento utilizado, no prazo informado no atendimento.</li>
              </ul>
              <p>
                Dúvidas ou solicitação de troca/devolução:{' '}
                <a
                  href={whatsappLink('Olá! Preciso de ajuda com troca ou devolução de um pedido da Mel, Própolis & Cia.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-light)] hover:text-[var(--accent)] transition-colors"
                >
                  WhatsApp (18) 99612-8381
                </a>{' '}
                ou e-mail melpropolis.cia@gmail.com.
              </p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
