import { X } from 'lucide-react';
import { useEscapeKey } from '@/lib/hooks';

interface SearchOverlayProps {
  query: string;
  onQueryChange: (query: string) => void;
  onClose: () => void;
  resultCount: number;
}

export function SearchOverlay({ query, onQueryChange, onClose, resultCount }: SearchOverlayProps) {
  useEscapeKey(onClose, true);

  return (
    <div
      className="animate-overlay-in fixed inset-0 z-50 bg-night-950/85 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <div className="mx-auto max-w-2xl px-5 pt-28" onClick={(e) => e.stopPropagation()}>
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Busca de produtos"
          className="glass glass-luminous rounded-2xl p-4"
        >
          <div className="flex items-center gap-3">
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Buscar por nome, categoria ou descrição…"
              aria-label="Buscar produtos"
              className="w-full bg-transparent px-2 py-3 font-display text-2xl text-white placeholder:text-silver-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar busca"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-silver-400 transition-colors hover:text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          {query.trim() !== '' && (
            <p className="border-t border-white/[0.06] px-2 pb-1 pt-3 text-xs text-silver-500">
              {resultCount === 0
                ? 'Nenhuma peça encontrada para essa busca.'
                : `${resultCount} ${resultCount === 1 ? 'peça encontrada' : 'peças encontradas'} — veja o resultado na coleção.`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
