import create from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: !!token
        }),

      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false
        }),

      updateUser: (user) => set({ user })
    }),
    {
      name: 'auth-storage'
    }
  )
);

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      setCart: (cart) =>
        set({
          items: cart.items || [],
          totalItems: cart.totalItems || 0,
          totalPrice: cart.totalPrice || 0
        }),

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product._id === product._id
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product._id === product._id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            };
          }

          return {
            items: [...state.items, { product, quantity }]
          };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product._id !== productId)
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product._id === productId ? { ...item, quantity } : item
          )
        })),

      clearCart: () =>
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0
        })
    }),
    {
      name: 'cart-storage'
    }
  )
);

export const useWishlistStore = create(
  persist(
    (set) => ({
      wishlist: [],

      setWishlist: (items) => set({ wishlist: items }),

      addToWishlist: (product) =>
        set((state) => {
          if (state.wishlist.find((item) => item._id === product._id)) {
            return state;
          }
          return {
            wishlist: [...state.wishlist, product]
          };
        }),

      removeFromWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item._id !== productId)
        })),

      isInWishlist: (productId) =>
        (state) => state.wishlist.some((item) => item._id === productId)
    }),
    {
      name: 'wishlist-storage'
    }
  )
);
