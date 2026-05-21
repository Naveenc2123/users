// pages/api/cart/index.js
// URL: /api/cart
//
// DIFFERENCE from App Router:
//   App Router  → named exports:  export async function GET() { ... }
//   Pages Router → one default export that checks req.method

// In-memory cart storage (resets when server restarts)
// In a real app you would use a database
let cartItems = [];

export default function handler(req, res) {
  if (req.method === "GET") {
    // Return all cart items
    return res.status(200).json({ cart: cartItems });
  }

  if (req.method === "POST") {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "items array is required" });
    }

    // Save the first item's productId and quantity
    // (you can loop here if you want to save all items)
    const productId = items[0]?.id;
    const quantity  = items[0]?.quantity;
    cartItems.push({ productId, quantity });

    console.log("Cart updated:", cartItems);
    return res.status(200).json({ message: "Item added to cart", cart: cartItems });
  }

  // Any other HTTP method → 405 Method Not Allowed
  res.status(405).json({ error: "Method not allowed" });
}
