import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
  formatPrice,
} from '@/data/products';
import { storeConfig } from '@/data/content';
import { cartShipping, cartSubtotal, useCart } from '@/store/cart';
import { useEscapeKey, useLockBodyScroll } from '@/lib/hooks';

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const items = useCart((s) => s.items);
  const closeCart = useCart((s) => s.closeCart);
  const removeItem = useCart((s) => s.removeItem);
  const updateQuantity = useCart((s) => s.updateQuantity);

  useLockBodyScroll(isOpen);
  useEscapeKey(closeCart, isOpen);

  if (!isOpen) return null;

  const subtotal = cartSubtotal(items);
  const shipping = cartShipping(items);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const canCheckout = items.length > 0;

  return (
    <div
      className="animate-overlay-in fixed inset-0 z-50 bg-night-950/70 backdrop-blur-sm"
      onClick={closeCart}
      role="presentation"
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Sacola de compras"
        className="animate-drawer-in glass absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-white/[0.08] bg-night-900/95"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">
          <h2 className="flex items-center gap-3 font-display text-2xl font-light text-white">
            <ShoppingBag className="h-5 w-5 text-silver-400" strokeWidth={1.5} />
            Sua sacola
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar sacola"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-silver-400 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
              <ShoppingBag className="h-6 w-6 text-silver-500" strokeWidth={1.2} />
            </div>
            <p className="font-display text-2xl text-silver-300">Sacola vazia</p>
            <p className="text-sm text-silver-500">
              Explore a coleção e encontre a peça que tem a sua cara.
            </p>
            <button type="button" onClick={closeCart} className="btn-secondary mt-2">
              Ver a coleção
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="border-b border-white/[0.06] px-6 py-4">
              <p className="mb-2 text-xs text-silver-400">
                {remaining > 0 ? (
                  <>
                    Faltam{' '}
                    <strong className="font-medium text-white">{formatPrice(remaining)}</strong>{' '}
                    para o frete grátis
                  </>
                ) : (
                  <strong className="font-medium text-white">
                    Você garantiu o frete grátis
                  </strong>
                )}
              </p>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso até o frete grátis"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-silver-500 to-silver-300 transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.variant}`}
                  className="flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-20 w-16 shrink-0 rounded-xl bg-black object-cover brightness-[0.82] contrast-[1.15] saturate-[0.72]"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-lg leading-tight text-white">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.variant)}
                        aria-label={`Remover ${item.name} da sacola`}
                        className="shrink-0 text-silver-500 transition-colors hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                    <p className="mt-0.5 truncate text-[0.7rem] text-silver-500">
                      {item.variant}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-white/10">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.variant, item.quantity - 1)
                          }
                          aria-label={`Diminuir quantidade de ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-silver-400 transition-colors hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="w-7 text-center text-xs text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.variant, item.quantity + 1)
                          }
                          aria-label={`Aumentar quantidade de ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-silver-400 transition-colors hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                      <span className="text-sm text-silver-300">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Summary */}
            <div className="border-t border-white/[0.06] px-6 py-5">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-silver-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-silver-400">
                  <span className="flex items-center gap-2">
                    <Truck className="h-4 w-4" strokeWidth={1.5} />
                    Frete
                  </span>
                  <span>
                    {shipping === 0 ? (
                      <strong className="font-medium text-white">Grátis</strong>
                    ) : (
                      formatPrice(SHIPPING_FEE)
                    )}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/[0.06] pt-3 text-base text-white">
                  <span className="font-display text-xl">Total</span>
                  <span className="font-display text-xl">{formatPrice(subtotal + shipping)}</span>
                </div>
              </div>
              <p className="mt-2 text-[0.68rem] leading-relaxed text-silver-500">
                Entrega de 20 a 45 dias corridos com rastreio · Troca em até 7 dias
              </p>

              {canCheckout &&
                (storeConfig.shopifyCheckoutUrl ? (
                  <a
                    href={storeConfig.shopifyCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-5 w-full"
                  >
                    Finalizar compra
                  </a>
                ) : (
                  <div className="mt-5">
                    <button type="button" disabled className="btn-primary w-full cursor-not-allowed opacity-40">
                      Finalizar compra
                    </button>
                    <p className="mt-2 text-center text-[0.68rem] leading-relaxed text-silver-500">
                      O checkout externo será ativado quando a loja for conectada
                      à Shopify. Seus itens ficam guardados nesta sacola.
                    </p>
                  </div>
                ))}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
