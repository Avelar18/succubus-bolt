import { Search } from 'lucide-react';
import type { Product } from '@/data/products';
import { formatPrice } from '@/data/products';
import { useCart } from '@/store/cart';

interface ProductCardProps {
  product: Product;
  onOpen: (product: Product) => void;
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem);
  const defaultVariant = product.variants
    .map((g) => g.options[0])
    .join(' · ');

  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`Ver produto ${product.name}`}
        className="glass glass-luminous relative block overflow-hidden rounded-2xl transition-all duration-500 hover:border-white/20 hover:shadow-[0_32px_80px_-32px_rgba(0,0,0,0.9)]"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-black">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-contain bg-black opacity-90 brightness-[0.82] contrast-[1.15] saturate-[0.72] transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:brightness-90"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night-950/90 to-transparent" />
        <span className="pointer-events-none absolute left-4 top-4 border border-white/10 bg-night-950/70 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-silver-400 backdrop-blur-md">
          {product.category}
        </span>
        <span className="pointer-events-none absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-night-950/70 text-silver-300 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
          <Search className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </button>

      <div className="flex flex-1 flex-col px-1.5 pt-4">
        <h3 className="font-display text-xl leading-snug text-white">{product.name}</h3>
        <p className="mt-1 text-xs text-silver-500">{defaultVariant}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <span className="text-sm font-medium tracking-wide text-silver-300">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => addItem(product, defaultVariant, 1)}
            className="border border-white/15 px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-silver-300 transition-all duration-300 hover:border-white/35 hover:bg-white/[0.06] hover:text-white"
          >
            Comprar
          </button>
        </div>
      </div>
    </article>
  );
}
