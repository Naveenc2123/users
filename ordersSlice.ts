// store/ordersSlice.ts
import { Product } from "./cartSlice";

export interface Order {
  id: string;
  userId: string;
  items: Product[];
  total: number;
  status: "pending" | "confirmed" | "delivered";
  createdAt: string;
}

export interface OrdersSlice {
  userOrders: Record<string, Order[]>;
  getOrders:   (userId: string) => Order[];
  placeOrder:  (userId: string, items: Product[], total: number) => Order;
  clearOrders: (userId: string) => void;
}

export const createOrdersSlice = (set: any, get: any): OrdersSlice => ({
  userOrders: {},

  getOrders: (userId) => {
    const orders = get().userOrders[userId] || [];
    return [...orders].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  placeOrder: (userId, items, total) => {
    const newOrder: Order = {
      id:        `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId,
      items:     [...items],
      total,
      status:    "confirmed",
      createdAt: new Date().toISOString(),
    };
    set((state: any) => ({
      userOrders: {
        ...state.userOrders,
        [userId]: [...(state.userOrders[userId] || []), newOrder],
      },
    }));
    return newOrder;
  },

  clearOrders: (userId) => {
    set((state: any) => ({
      userOrders: { ...state.userOrders, [userId]: [] },
    }));
  },
});
