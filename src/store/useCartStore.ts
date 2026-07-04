import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, rentalDays?: number) => void;
  removeItem: (productId: string) => void;
  removeItems: (productIds: string[]) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateRentalDays: (productId: string, rentalDays: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1, rentalDays = 1) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => item.product.id === product.id
          );

          if (existingItemIndex > -1) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += quantity;
            return { items: newItems };
          }

          return {
            items: [...state.items, { product, quantity, rentalDays }],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      removeItems: (productIds) => {
        set((state) => ({
          items: state.items.filter((item) => !productIds.includes(item.product.id)),
        }));
      },

      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      updateRentalDays: (productId, rentalDays) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, rentalDays } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => {
        const { items } = get();
        return items.reduce(
          (total, item) => total + item.product.price_per_day * item.quantity * item.rentalDays,
          0
        );
      },
    }),
    {
      name: 'scaffoldpro-cart-storage',
      // We don't want to persist the UI state (isOpen)
      partialize: (state) => ({ items: state.items }),
    }
  )
);
