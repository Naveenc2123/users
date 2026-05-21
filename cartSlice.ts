// store/cartSlice.ts
// This file handles everything related to the shopping cart.
// A "slice" means one piece of the overall app state.
// The store is shared between pages - no changes needed for page router.

export interface Product {
  id: string | number;
  name: string;    // product title stored as "name"
  title?: string;  // some APIs return "title" - we handle both
  price: number;
  image: string;
  quantity: number;
}

export interface CartSlice {
  userCarts: Record<string, Product[]>;
  getCartItems:   (userId: string) => Product[];
  addToCart:      (userId: string, product: Product) => void;
  removeFromCart: (userId: string, productId: string | number) => void;
  updateQuantity: (userId: string, productId: string | number, delta: number) => void;
  clearCart:      (userId: string) => void;
  getCartTotal:   (userId: string) => number;
  getCartCount:   (userId: string) => number;
}

export const createCartSlice = (set: any, get: any): CartSlice => ({
  userCarts: {},

  getCartItems: (userId) => get().userCarts[userId] || [],

  addToCart: (userId, product) => {
    set((state: any) => {
      const currentCart: Product[] = state.userCarts[userId] || [];
      const existingItem = currentCart.find((item) => item.id === product.id);

      const updatedCart = existingItem
        ? currentCart.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...currentCart, { ...product, name: product.name || product.title || "Unknown", quantity: 1 }];

      return { userCarts: { ...state.userCarts, [userId]: updatedCart } };
    });
  },

  updateQuantity: (userId, productId, delta) => {
    set((state: any) => {
      const updatedCart = (state.userCarts[userId] || [])
        .map((item: Product) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item: Product) => item.quantity > 0);
      return { userCarts: { ...state.userCarts, [userId]: updatedCart } };
    });
  },

  removeFromCart: (userId, productId) => {
    set((state: any) => ({
      userCarts: {
        ...state.userCarts,
        [userId]: (state.userCarts[userId] || []).filter(
          (item: Product) => item.id !== productId
        ),
      },
    }));
  },

  clearCart: (userId) => {
    set((state: any) => ({
      userCarts: { ...state.userCarts, [userId]: [] },
    }));
  },

  getCartTotal: (userId) => {
    const cart: Product[] = get().userCarts[userId] || [];
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getCartCount: (userId) => {
    const cart: Product[] = get().userCarts[userId] || [];
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  },
});
