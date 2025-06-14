import { create } from 'zustand';

export const useShopStore = create((set, get) => ({
  lovedItems: [],
  cartItems: [],

  toggleLove: (product) => {
    const existing = get().lovedItems.find((item) => item.id === product.id);
    if (existing) {
      set((state) => ({
        lovedItems: state.lovedItems.filter((item) => item.id !== product.id),
      }));
    } else {
      set((state) => ({
        lovedItems: [...state.lovedItems, product],
      }));
    }
  },

  addToCart: (product) => {
    const existing = get().cartItems.find((item) => item.id === product.id);
    if (existing) {
      return;
    }
    set((state) => ({
      cartItems: [...state.cartItems, { ...product, quantity: 1 }],
    }));
  },
}));
