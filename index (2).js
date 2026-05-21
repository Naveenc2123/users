// pages/api/orders/index.js
// URL: /api/orders
//
// GET  /api/orders?userId=123   → return orders for that user
// POST /api/orders              → create a new order
//
// Body for POST: { userId: string, items: Product[], total: number }

// In-memory storage (resets on server restart)
let orders = [];

export default function handler(req, res) {
  // ── GET: return orders for a user ──────────────────────────────────────────
  if (req.method === "GET") {
    const { userId } = req.query;

    if (!userId) {
      // No userId → return everything (admin use)
      return res.status(200).json({ orders });
    }

    // Filter orders by userId, newest first
    const userOrders = orders
      .filter((o) => o.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({ orders: userOrders });
  }

  // ── POST: create a new order ───────────────────────────────────────────────
  if (req.method === "POST") {
    const { userId, items, total } = req.body;

    // Basic validation
    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ error: "userId and items are required" });
    }

    const newOrder = {
      id:        `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId,
      items,
      total:     parseFloat((total || 0).toFixed(2)),
      status:    "confirmed",
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    console.log("New order:", newOrder.id);

    return res.status(201).json({ message: "Order placed successfully", order: newOrder });
  }

  res.status(405).json({ error: "Method not allowed" });
}
