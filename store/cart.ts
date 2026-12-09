import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: string;
  productName: string;
  basePrice: number;
  quantity: number;
  selectedOptions: Record<string, string[]>; // optionId -> [valueId, ...]
  optionPrices: Record<string, number>; // optionId -> total adjustment
  observations: string;
  imageUrl?: string;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateOption: (productId: string, optionId: string, valueId: string, priceAdjustment: number, selected: boolean) => void;
  updateObservations: (productId: string, observations: string) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  subtotal: () => number;
  itemCount: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const { items } = get();
        const existing = items.find((i) => i.productId === item.productId);

        if (existing) {
          set({
            items: items.map((i) =>
              i.productId === item.productId
                ? { ...i, quantity: i.quantity + (item.quantity ?? 1) }
                : i
            ),
          });
        } else {
          set({
            items: [...items, { ...item, quantity: item.quantity ?? 1 }],
          });
        }
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          ),
        });
      },

      updateOption: (productId, optionId, valueId, priceAdjustment, selected) => {
        set({
          items: get().items.map((i) => {
            if (i.productId !== productId) return i;

            const currentValues = i.selectedOptions[optionId] ?? [];
            let newValues = [...currentValues];

            if (selected) {
              if (!newValues.includes(valueId)) newValues.push(valueId);
            } else {
              newValues = newValues.filter((v) => v !== valueId);
            }

            const newSelectedOptions = { ...i.selectedOptions, [optionId]: newValues };
            const newOptionPrices = { ...i.optionPrices };

            // Recalcula preço da opção
            let totalAdjustment = 0;
            newValues.forEach((v) => {
              // priceAdjustment vem do valor selecionado; simplificação: soma se selecionado
              totalAdjustment += priceAdjustment;
            });
            newOptionPrices[optionId] = totalAdjustment;

            return { ...i, selectedOptions: newSelectedOptions, optionPrices: newOptionPrices };
          }),
        });
      },

      updateObservations: (productId, observations) => {
        set({
          items: get().items.map((i) =>
            i.productId === productId ? { ...i, observations } : i
          ),
        });
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((i) => i.productId !== productId) });
      },

      clear: () => set({ items: [] }),

      subtotal: () => {
        return get().items.reduce((acc, item) => {
          const optionTotal = Object.values(item.optionPrices).reduce((a, b) => a + b, 0);
          return acc + (item.basePrice + optionTotal) * item.quantity;
        }, 0);
      },

      itemCount: () => {
        return get().items.reduce((acc, item) => acc + item.quantity, 0);
      },
    }),
    { name: "confeitaria-cart" }
  )
);