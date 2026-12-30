import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Truck, X } from 'lucide-react';
import type { Product } from '@/data/products';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '@/data/products';
import { useCart } from '@/store/cart';
import { useEscapeKey, useLockBodyScroll } from '@/lib/hooks';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const addItem = useCart((s) => s.addItem);
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.variants.map((g) => [g.label, g.options[0]])),
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useLockBodyScroll(true);
  useEscapeKey(onClose, true);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  const variantLabel = product.variants
    .map((g) => `${g.label}: ${selected[g.label]}`)
    .join(' · ');

  return (
    <div
      className="animate-overlay-in fixed inset-0 z-50 flex items-end justify-center bg-night-950/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Produto ${product.name}`}
        className="animate-modal-in glass glass-luminous relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl lg:flex-row"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-night-950/70 text-silver-300 backdrop-blur-md transition-colors hover:text-white"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {/* Photo */}
        <div className="relative shrink-0 bg-black sm:h-80 lg:h-auto lg:w-1/2">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="h-64 w-full bg-black object-contain brightness-[0.82] contrast-[1.15] saturate-[0.72] sm:h-80 lg:h-full"
          />
          <span className="absolute left-5 top-5 border border-white/10 bg-night-950/70 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-silver-400 backdrop-blur-md">
            {product.category}
          </span>
        </div>

        {/* Details */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-9">
          <h2 className="font-display text-3xl font-light leading-tight text-white sm:text-4xl">
            {product.name}
          </h2>
          <p className="mt-2 text-lg text-silver-400">{formatPrice(product.price)}</p>

          <p className="mt-5 text-sm font-light leading-relaxed text-silver-400">
            {product.description}
          </p>

          {/* Variants */}
          <div className="mt-7 space-y-5">
            {product.variants.map((group) => (
              <div key={group.label}>
                <p className="mb-2 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-silver-500">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const active = selected[group.label] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setSelected((prev) => ({ ...prev, [group.label]: option }))
                        }
                        className={`border px-4 py-2 text-xs transition-all duration-300 ${
                          active
                            ? 'border-white/45 bg-white/[0.08] text-white'
                            : 'border-white/10 text-silver-400 hover:border-white/30 hover:text-silver-200'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quantity + add */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center border border-white/10">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="flex h-12 w-12 items-center justify-center text-silver-400 transition-colors hover:text-white"
              >
                <Minus className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span
                className="w-10 text-center text-sm text-white"
                aria-live="polite"
                aria-label={`Quantidade: ${quantity}`}
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Aumentar quantidade"
                className="flex h-12 w-12 items-center justify-center text-silver-400 transition-colors hover:text-white"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                addItem(product, variantLabel, quantity);
                setAdded(true);
              }}
              className="btn-primary flex-1"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.5} /> Adicionado
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} /> Adicionar à sacola
                </>
              )}
            </button>
          </div>

          {/* Honest delivery */}
          <div className="mt-7 flex items-start gap-3 border-t border-white/[0.06] pt-5">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-silver-500" strokeWidth={1.5} />
            <p className="text-xs leading-relaxed text-silver-500">
              Entrega de <strong className="font-medium text-silver-300">20 a 45 dias corridos</strong> com
              código de rastreio. Frete grátis em pedidos acima de{' '}
              {formatPrice(FREE_SHIPPING_THRESHOLD)}; abaixo disso, frete de R$ 22. Troca em até 7 dias
              após o recebimento.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
