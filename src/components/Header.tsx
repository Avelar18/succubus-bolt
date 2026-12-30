import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/store/cart';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Início', id: 'inicio' },
  { label: 'Coleção', id: 'colecao' },
  { label: 'Sobre', id: 'sobre' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contato', id: 'contato' },
];

export function Header({ onNavigate, onOpenSearch }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.openCart);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-night-950/80 backdrop-blur-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-auto md:py-5">
        {/* Mobile: logo only, large, absolutely centered — no name, no overlap */}
        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center md:hidden">
          <button
            type="button"
            onClick={() => go('inicio')}
            aria-label="SUCCUBUS — voltar ao início"
            className="pointer-events-auto flex h-14 w-14 items-center justify-center"
          >
            <img
              src="/logo-mulher-so-ela-transparente.png"
              alt="Logo SUCCUBUS"
              className="h-14 w-14 object-contain"
            />
          </button>
        </div>

        {/* Mobile right icons: pinned to the edge, never overlapping the logo */}
        <div className="absolute right-5 top-1/2 z-10 flex -translate-y-1/2 items-center gap-4 md:hidden">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar produtos"
            className="text-silver-400 transition-colors hover:text-white"
          >
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Abrir sacola${count > 0 ? `, ${count} ${count === 1 ? 'item' : 'itens'}` : ''}`}
            className="relative text-silver-400 transition-colors hover:text-white"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full border border-night-950 bg-silver-300 px-1 text-[0.6rem] font-semibold leading-none text-night-950">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="text-silver-400 transition-colors hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Desktop: nav left */}
        <nav className="hidden flex-1 items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_ITEMS.slice(0, 2).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-silver-400 transition-colors hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop: large horizontal wordmark, centered — no symbol */}
        <button
          type="button"
          onClick={() => go('inicio')}
          className="hidden md:block"
          aria-label="SUCCUBUS — voltar ao início"
        >
          <span className="font-display text-3xl font-medium tracking-[0.42em] text-white lg:text-4xl">
            SUCCUBUS
          </span>
        </button>

        {/* Desktop: nav right + icons */}
        <div className="hidden flex-1 items-center justify-end gap-8 md:flex">
          <nav aria-label="Navegação secundária" className="items-center gap-8 md:flex">
            {NAV_ITEMS.slice(2).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-silver-400 transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buscar produtos"
              className="text-silver-400 transition-colors hover:text-white"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir sacola${count > 0 ? `, ${count} ${count === 1 ? 'item' : 'itens'}` : ''}`}
              className="relative text-silver-400 transition-colors hover:text-white"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full border border-night-950 bg-silver-300 px-1 text-[0.6rem] font-semibold leading-none text-night-950">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="animate-fade-up border-t border-white/[0.06] bg-night-950/95 backdrop-blur-2xl md:hidden"
        >
          <ul className="flex flex-col px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  className="w-full py-3.5 text-left font-display text-xl text-silver-300 transition-colors hover:text-white"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
