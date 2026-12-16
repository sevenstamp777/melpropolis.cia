import Layout from '../components/layout';
import SEO from '../components/SEO';
import Link from 'next/link';
import { whatsappLink } from '../components/whatsapp';

export default function TermosPage() {
  return (
    <Layout>
      <SEO
        title="Termos de Compra"
        description="Termos de compra da Mel, Própolis & Cia: preços, atendimento pelo WhatsApp, entrega pelo parceiro e responsabilidades de cada parte."
        path="/termos"
      />
      <main className="min-h-screen bg-[var(--bg)]">
        <section className="py-20 border-b border-[var(--border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Link href="/" className="text-[var(--muted)] hover:text-[var(--accent-light)] text-sm transition-colors">
              ← Voltar ao site
            </Link>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--fg)] mt-6 mb-6">
              Termos de Compra
            </h1>
            <div className="space-y-6 text-[var(--muted)] text-[15px] leading-7">
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">1. Quem vende e quem entrega</h2>
              <p>
                Este site é a vitrine da <strong className="text-[var(--fg)]">Mel, Própolis &amp; Cia</strong> (Birigui/SP),
                revendedora dos produtos do parceiro mel.com.br. O atendimento e a orientação de
                compra são feitos pelo WhatsApp (18) 99612-8381. A entrega é realizada pelo
                parceiro (loja.mel.com.br), conforme disponibilidade e local.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">2. Preços</h2>
              <p>
                Os preços exibidos nas páginas dos produtos são os preços de varejo vigentes na
                data da consulta e podem ser atualizados sem aviso prévio. O valor que vale é o
                confirmado na conversa antes da conclusão do pedido, já com o frete informado.
                Preços para empresas e volume são confirmados em proposta, na página{' '}
                <Link href="/empresas" className="text-[var(--accent-light)] hover:text-[var(--accent)] transition-colors">Para empresas</Link>.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">3. Pedido e pagamento</h2>
              <p>
                O pedido é montado e confirmado pelo WhatsApp. As formas de pagamento aceitas e
                as condições (à vista ou parcelado, quando houver) são informadas na conversa,
                antes do fechamento. Nenhum pagamento é processado por este site.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">4. Frete e prazo</h2>
              <p>
                Frete e prazo dependem do produto, da disponibilidade e do endereço de entrega,
                e são confirmados pelo parceiro antes da conclusão do pedido. Não prometemos
                prazo ou valor de frete nesta página porque eles variam por destino.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">5. Troca, devolução e arrependimento</h2>
              <p>
                Valem as regras da página{' '}
                <Link href="/troca-e-devolucao" className="text-[var(--accent-light)] hover:text-[var(--accent)] transition-colors">Troca e Devolução</Link>,
                incluindo o direito de arrependimento em 7 dias corridos previsto no Código de
                Defesa do Consumidor para compras fora do estabelecimento.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">6. Informações dos produtos</h2>
              <p>
                Descrições, ingredientes, apresentação e validade são apresentados de forma
                informativa. Alimentos não substituem orientação médica ou nutricional. Confira
                sempre o rótulo do produto recebido.
              </p>
              <h2 className="font-display text-2xl font-bold text-[var(--fg)]">7. Contato</h2>
              <p>
                WhatsApp{' '}
                <a
                  href={whatsappLink('Olá! Vim pela página de termos de compra do site Mel, Própolis & Cia.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-light)] hover:text-[var(--accent)] transition-colors"
                >
                  (18) 99612-8381
                </a>{' '}
                · e-mail melpropolis.cia@gmail.com · Birigui/SP.
              </p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
