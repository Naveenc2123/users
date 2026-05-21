// store/store.ts
// Combines all slices. No changes needed for page router.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createCartSlice,    CartSlice    } from "./cartSlice";
import { createOrdersSlice,  OrdersSlice  } from "./ordersSlice";
import { createProductsSlice, ProductsSlice } from "./productsSlice";

type StoreState = CartSlice & OrdersSlice & ProductsSlice;

const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      ...createCartSlice(set, get),
      ...createOrdersSlice(set, get),
      ...createProductsSlice(set),
    }),
    {
      name: "lingopolo-store",
      // Only persist cart and orders - NOT filters (those reset each visit)
      partialize: (state) => ({
        userCarts:  state.userCarts,
        userOrders: state.userOrders,
      }),
    }
  )
);

export default useStore;
