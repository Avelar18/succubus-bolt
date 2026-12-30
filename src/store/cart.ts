import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/data/products';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '@/data/products';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
  variant: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, variant: string, quantity: number) => void;
  removeItem: (productId: string, variant: string) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (product, variant, quantity) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === product.id && item.variant === variant,
          );
          const items = existing
            ? state.items.map((item) =>
                item.productId === product.id && item.variant === variant
                  ? { ...item, quantity: Math.min(item.quantity + quantity, 20) }
                  : item,
              )
            : [
                ...state.items,
                {
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  imageAlt: product.imageAlt,
                  variant,
                  quantity,
                },
              ];
          return { items, isOpen: true };
        }),
      removeItem: (productId, variant) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.variant === variant),
          ),
        })),
      updateQuantity: (productId, variant, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter(
                  (item) => !(item.productId === productId && item.variant === variant),
                )
              : state.items.map((item) =>
                  item.productId === productId && item.variant === variant
                    ? { ...item, quantity: Math.min(quantity, 20) }
                    : item,
                ),
        })),
      clear: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    { name: 'succubus-cart', partialize: (state) => ({ items: state.items }) },
  ),
);

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function cartShipping(items: CartItem[]): number {
  const subtotal = cartSubtotal(items);
  if (subtotal === 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}
