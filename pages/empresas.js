import { useState } from 'react';
import Layout from '../components/layout';
import SEO from '../components/SEO';

const WHATSAPP_NUMBER = '5518996128381';

export default function EmpresasPage() {
  const [form, setForm] = useState({
    empresa: '',
    cnpj: '',
    cidade: '',
    volume: '',
    prazo: '',
  });

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const lines = [
      'Olá! Somos a empresa ' + form.empresa + ' (CNPJ ' + form.cnpj + '), de ' + form.cidade + '.',
      'Queremos uma tabela de volumes para revenda de mel e própolis.',
      'Volume que precisamos: ' + form.volume + '.',
    ];
    if (form.prazo.trim()) {
      lines.push('Prazo que precisamos: ' + form.prazo + '.');
    }
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Layout>
      <SEO
        title="Para empresas — mel e própolis para o seu negócio"
        description="Mel puro e própolis com origem comprovada para lojas, mercados, empórios e revendedores. Pedido mínimo no atacado R$ 400, envio por dropshipping e marca própria."
        path="/empresas"
      />
      <main className="min-h-screen bg-[var(--bg)]">
        {/* Hero Section */}
        <section className="py-20 border-b border-[var(--border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent-light)] text-xs font-medium border border-[var(--accent)]/20 mb-6">
              🏪 Para empresas
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--fg)] mb-6">
              Para empresas — mel e própolis para o seu negócio
            </h1>
            <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto">
              Você tem loja, mercado, empório ou vende produtos naturais? Fornecemos mel puro
              e própolis com origem comprovada, em volumes para revenda.
            </p>
          </div>
        </section>

        {/* Conditions */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                <div className="text-3xl mb-4">📦</div>
                <h3 className="font-display font-semibold text-xl text-[var(--fg)] mb-2">
                  Pedido mínimo no atacado: R$ 400
                </h3>
                <p className="text-[var(--muted)] text-sm">
                  Volumes para revenda, com origem comprovada: entreposto IRAÊ MEL, SIF 5250,
                  com laudo por lote e origem rastreada.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                <div className="text-3xl mb-4">🚚</div>
                <h3 className="font-display font-semibold text-xl text-[var(--fg)] mb-2">
                  Envio por dropshipping
                </h3>
                <p className="text-[var(--muted)] text-sm">
                  Sem precisar de estoque: o pedido vai direto do entreposto para o seu cliente.
                  Prefere retirar? A loja do parceiro fica na Rua Henrique Ongari, 176,
                  Água Branca, São Paulo, SP.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
                <div className="text-3xl mb-4">🏷️</div>
                <h3 className="font-display font-semibold text-xl text-[var(--fg)] mb-2">
                  Marca própria
                </h3>
                <p className="text-[var(--muted)] text-sm">
                  Envase a partir de 25 kg ou 100 unidades, com seu rótulo, código de barras e
                  laudo. Produção em até 14 dias — por isso a marca própria é um projeto,
                  combinado caso a caso, e não um pedido comum.
                </p>
              </div>
            </div>
            <p className="text-center text-sm text-[var(--muted)] max-w-2xl mx-auto mt-8">
              Os valores por volume são confirmados na proposta, depois que entendermos o seu
              pedido. Preencha o formulário abaixo e receba a tabela de volumes pelo WhatsApp.
            </p>
          </div>
        </section>

        {/* Lead form */}
        <section className="py-20 border-t border-[var(--border)] bg-[var(--bg-subtle)]">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-[var(--fg)] mb-4">
                Peça sua tabela de volumes
              </h2>
              <p className="text-[var(--muted)]">
                Preencha os dados e o pedido chega pronto no nosso WhatsApp.
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 space-y-5"
            >
              <div>
                <label htmlFor="empresa" className="block text-sm font-medium text-[var(--fg)] mb-1">
                  Nome da empresa *
                </label>
                <input
                  id="empresa"
                  type="text"
                  required
                  value={form.empresa}
                  onChange={update('empresa')}
                  placeholder="Ex.: Empório Natural"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label htmlFor="cnpj" className="block text-sm font-medium text-[var(--fg)] mb-1">
                  CNPJ *
                </label>
                <input
                  id="cnpj"
                  type="text"
                  required
                  value={form.cnpj}
                  onChange={update('cnpj')}
                  placeholder="00.000.000/0000-00"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label htmlFor="cidade" className="block text-sm font-medium text-[var(--fg)] mb-1">
                  Cidade/UF *
                </label>
                <input
                  id="cidade"
                  type="text"
                  required
                  value={form.cidade}
                  onChange={update('cidade')}
                  placeholder="Ex.: Birigui/SP"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label htmlFor="volume" className="block text-sm font-medium text-[var(--fg)] mb-1">
                  Volume que precisa *
                </label>
                <input
                  id="volume"
                  type="text"
                  required
                  value={form.volume}
                  onChange={update('volume')}
                  placeholder="Ex.: 50 kg por mês"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label htmlFor="prazo" className="block text-sm font-medium text-[var(--fg)] mb-1">
                  Prazo que precisa
                </label>
                <input
                  id="prazo"
                  type="text"
                  value={form.prazo}
                  onChange={update('prazo')}
                  placeholder="Ex.: em até 15 dias"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--honey)] hover:bg-[var(--amber)] text-[var(--bg)] font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-[var(--honey)]/30"
              >
                <span>💬</span>
                Chamar no WhatsApp
              </button>
            </form>
          </div>
        </section>
      </main>
    </Layout>
  );
}
