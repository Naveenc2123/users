// pages/orders.tsx
//
// Order history page
//
// KEY DIFFERENCE from App Router:
//   App Router  → app/orders/page.tsx   (folder structure)
//   Pages Router → pages/orders.tsx     (flat file, URL = /orders)

import { useSession }        from "next-auth/react";
import { useRouter }         from "next/router"; // ← next/router
import useStore              from "@/store/store";
import { Order }             from "@/store/ordersSlice";

function OrderCard({ order }: { order: Order }) {
  const formattedDate = new Date(order.createdAt).toLocaleString("en-US", {
    year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  const statusColors: Record<string, string> = {
    pending:   "bg-yellow-100 text-yellow-700",
    confirmed: "bg-green-100 text-green-700",
    delivered: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Order ID</p>
          <p className="font-mono text-sm font-semibold text-gray-700">{order.id}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">{formattedDate}</p>
          <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
            {order.status}
          </span>
        </div>
      </div>

      <hr className="border-gray-100 mb-4" />

      <div className="flex flex-col gap-3">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <img src={item.image} alt={item.name} className="w-14 h-14 object-contain rounded-lg bg-gray-50 border border-gray-100" />
            <div className="flex-grow">
              <p className="text-sm font-medium text-gray-700 leading-tight">
                {item.name.length > 45 ? `${item.name.slice(0, 45)}...` : item.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">${item.price} × {item.quantity}</p>
            </div>
            <p className="text-sm font-semibold text-gray-700 ml-auto">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
        <span className="text-gray-500 text-sm">
          {order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s)
        </span>
        <div className="text-right">
          <p className="text-xs text-gray-400">Order Total</p>
          <p className="text-lg font-bold text-green-600">${order.total.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const { data: session } = useSession();
  const router            = useRouter();
  const userId = (session?.user as any)?.id?.toString() || session?.user?.email || "";
  const orders = useStore((s) => s.getOrders(userId));

  if (!session) return (
    <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
      <p className="text-xl text-gray-500">Please log in to view your orders</p>
      <button onClick={() => router.push("/login")} className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
        Go to Login
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24 px-4 py-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => router.push("/product")} className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 text-sm">
            ← Shop
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Order History</h1>
            <p className="text-gray-500 text-sm">
              {orders.length === 0 ? "No orders yet" : `${orders.length} order${orders.length > 1 ? "s" : ""} placed`}
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <span className="text-7xl">📦</span>
            <p className="text-xl text-gray-400">No orders yet</p>
            <p className="text-gray-400 text-sm text-center">Your past orders will appear here after you buy something</p>
            <button onClick={() => router.push("/product")} className="mt-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        )}
      </div>
    </div>
  );
}
