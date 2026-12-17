import Link from 'next/link';
import { whatsappLink } from './whatsapp';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/bee-icon.svg" alt="Mel, Própolis & Cia" className="w-10 h-10" />
              <span className="font-display font-semibold text-lg text-[var(--fg)]">
                Mel, Própolis &amp; Cia
              </span>
            </div>
            <p className="text-[var(--muted)] text-sm max-w-md leading-relaxed">
              Produtos apícolas 100% naturais, com origem rastreada e inspecionada.
              Própolis verde, mel puro e derivados com qualidade premium.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href={whatsappLink('Olá! Vim pelo site Mel, Própolis & Cia e quero atendimento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] hover:text-[var(--amber)] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-[var(--fg)] mb-4 text-sm">Navegação</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Início</Link></li>
              <li><Link href="/#produtos" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Produtos</Link></li>
              <li><Link href="/empresas" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Para empresas</Link></li>
              <li><a href="https://loja.mel.com.br/loja/?affid=7OSNDZS10U" target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Loja do Mel (parceiro)</a></li>
              <li><Link href="/sobre" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Sobre</Link></li>
              <li><Link href="/contato" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Contato</Link></li>
              <li><Link href="/privacidade" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Política de Privacidade</Link></li>
              <li><Link href="/troca-e-devolucao" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Troca e Devolução</Link></li>
              <li><Link href="/termos" className="text-[var(--muted)] hover:text-[var(--fg)] text-sm transition-colors">Termos de Compra</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[var(--fg)] mb-4 text-sm">Contato</h4>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>melpropolis.cia@gmail.com</li>
              <li>Birigui/SP</li>
              <li>
                <a
                  href={whatsappLink('Olá! Vim pelo site Mel, Própolis & Cia e quero atendimento.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--amber)] transition-colors"
                >
                  WhatsApp: (18) 99612-8381
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[var(--border)] text-center">
          <p className="text-[var(--muted)] text-xs">
            © {currentYear} Mel, Própolis &amp; Cia. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}