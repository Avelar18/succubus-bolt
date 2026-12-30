import { Instagram, Mail } from 'lucide-react';
import { storeConfig } from '@/data/content';

interface FooterProps {
  onOpenPolicy: (pageId: string) => void;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onOpenPolicy, onNavigate }: FooterProps) {
  const policies = [
    { id: 'trocas', label: 'Trocas e Devoluções' },
    { id: 'frete', label: 'Frete e Prazos' },
    { id: 'privacidade', label: 'Privacidade (LGPD)' },
    { id: 'termos', label: 'Termos de Uso' },
  ];

  const nav = [
    { id: 'inicio', label: 'Início' },
    { id: 'colecao', label: 'Coleção' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <footer id="contato" className="scroll-mt-24 border-t border-white/[0.06] bg-night-900/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-3xl font-medium tracking-[0.32em] text-white">
              SUCCUBUS
            </p>
            <p className="mt-4 max-w-xs text-xs font-light leading-relaxed text-silver-500">
              Harness, chokers, cintos e acessórios dark. Poder que vem de
              dentro — prata sobre preto, feito no Brasil.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Links do rodapé — navegação">
            <h3 className="eyebrow mb-5">Navegação</h3>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-silver-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Policies */}
          <nav aria-label="Links do rodapé — políticas">
            <h3 className="eyebrow mb-5">Políticas</h3>
            <ul className="space-y-3">
              {policies.map((policy) => (
                <li key={policy.id}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(policy.id)}
                    className="text-sm text-silver-400 transition-colors hover:text-white"
                  >
                    {policy.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="eyebrow mb-5">Contato</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${storeConfig.email}`}
                  className="flex items-center gap-3 text-sm text-silver-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  {storeConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={storeConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-silver-400 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  {storeConfig.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-[0.68rem] text-silver-500">
            © {new Date().getFullYear()} SUCCUBUS. Todos os direitos reservados.
          </p>
          <p className="text-[0.68rem] text-silver-500">
            Conteúdo para maiores de 18 anos · Vendido e enviado do Brasil
          </p>
        </div>
      </div>
    </footer>
  );
}
