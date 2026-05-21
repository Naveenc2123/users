# 📁 Pages Router Migration Guide
## App Router → Pages Router: Complete Reference

---

## ✅ FINAL FOLDER STRUCTURE

```
your-project/
│
├── middleware.ts                        ← Route protection (same as before)
│
├── lib/
│   └── auth.js                         ← NextAuth config (was: auth.js at root)
│
├── store/                              ← Zustand slices (NO CHANGES NEEDED)
│   ├── cartSlice.ts
│   ├── ordersSlice.ts
│   ├── productsSlice.ts
│   └── store.ts
│
├── components/                         ← Shared UI components (was: app/component/)
│   ├── Navbar.tsx                      ← Updated imports (next/router)
│   └── Footer.tsx                      ← No changes needed
│
├── styles/
│   └── globals.css                     ← Same CSS (was: app/globals.css)
│
└── pages/                              ← ALL pages live here (replaces app/)
    ├── _app.tsx                        ← NEW: replaces app/layout.tsx
    ├── _document.tsx                   ← NEW: provides <html><body> shell
    ├── index.tsx                       ← Home page  (was: app/page.tsx)
    ├── login.tsx                       ← Login page (was: app/login/page.tsx)
    ├── cart.tsx                        ← Cart page  (was: app/cart/page.tsx)
    ├── orders.tsx                      ← Orders page (was: app/orders/page.tsx)
    │
    ├── product/
    │   ├── index.tsx                   ← /product  (was: app/product/page.tsx)
    │   └── [id].tsx                    ← /product/5 (was: app/product/[id]/page.tsx)
    │
    └── api/                            ← API routes (was: app/ApiGeneration/)
        ├── auth/
        │   └── [...nextauth].js        ← NextAuth handler (was: app/api/auth/[...nextauth]/route.js)
        ├── products/
        │   └── index.js                ← GET /api/products (was: app/ApiGeneration/data/route.js)
        ├── cart/
        │   └── index.js                ← GET+POST /api/cart (was: app/ApiGeneration/cart/route.js)
        └── orders/
            └── index.js                ← GET+POST /api/orders (was: app/ApiGeneration/orders/route.js)
```

---

## 🔄 KEY DIFFERENCES — APP ROUTER vs PAGES ROUTER

### 1. Page Files

| App Router | Pages Router |
|-----------|-------------|
| `app/page.tsx` | `pages/index.tsx` |
| `app/login/page.tsx` | `pages/login.tsx` |
| `app/cart/page.tsx` | `pages/cart.tsx` |
| `app/orders/page.tsx` | `pages/orders.tsx` |
| `app/product/page.tsx` | `pages/product/index.tsx` |
| `app/product/[id]/page.tsx` | `pages/product/[id].tsx` |

**Rule:** In Pages Router, the filename IS the URL. No `page.tsx` wrapper needed.

---

### 2. Layout & Providers

| App Router | Pages Router |
|-----------|-------------|
| `app/layout.tsx` | `pages/_app.tsx` |
| `<html><body>` in layout.tsx | `pages/_document.tsx` |
| `Providers.js` wrapping `SessionProvider` | SessionProvider directly in `_app.tsx` |
| `"use client"` needed for hooks | No directive needed — all client by default |

---

### 3. Router (MOST IMPORTANT CHANGE)

```typescript
// ❌ App Router — DO NOT USE in Pages Router
import { useRouter, usePathname, useParams } from "next/navigation";

// ✅ Pages Router — USE THIS
import { useRouter } from "next/router";

// Getting the current URL path:
// App Router:   const pathname = usePathname();
// Pages Router: const pathname = router.pathname;

// Getting URL params like /product/[id]:
// App Router:   const { id } = useParams();
// Pages Router: const { id } = router.query;
```

---

### 4. API Routes

```javascript
// ❌ App Router style — named exports
// app/ApiGeneration/data/route.js
export async function GET(request) {
  return NextResponse.json(data);
}
export async function POST(request) {
  const body = await request.json();
  return NextResponse.json(result);
}

// ✅ Pages Router style — one default export, check req.method
// pages/api/products/index.js
export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(data);
  }
  if (req.method === "POST") {
    const body = req.body; // ← no await needed, already parsed
    return res.status(200).json(result);
  }
  res.status(405).json({ error: "Method not allowed" });
}
```

---

### 5. NextAuth Config

```javascript
// ❌ App Router — auth.js at root, exports handlers
// auth.js
import NextAuth from "next-auth";
export const { handlers, signIn, signOut, auth } = NextAuth({ ... });

// ✅ Pages Router — lib/auth.js exports authOptions object only
// lib/auth.js
import CredentialsProvider from "next-auth/providers/credentials";
export const authOptions = {
  providers: [...],
  callbacks: { jwt, session },
};

// ✅ Pages Router — catch-all route calls NextAuth(authOptions)
// pages/api/auth/[...nextauth].js
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";
export default NextAuth(authOptions);
```

---

### 6. Getting Session in a Page

```typescript
// ❌ App Router — async server component
import { auth } from "@/auth";
export default async function Page() {
  const session = await auth();
  if (!session) return <p>Not logged in</p>;
}

// ✅ Pages Router — client component with hook
import { useSession } from "next-auth/react";
export default function Page() {
  const { data: session, status } = useSession();
  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Not logged in</p>;
}
```

---

### 7. Login redirect

```typescript
// App Router signIn
await signIn("credentials", { email, password, redirectTo: "/" });

// Pages Router signIn (redirect: false lets you handle errors manually)
const result = await signIn("credentials", { email, password, redirect: false });
if (result?.ok) router.push("/");
else setError("Invalid credentials");
```

---

### 8. API URL Changes

| Old (App Router) | New (Pages Router) |
|-----------------|-------------------|
| `/ApiGeneration/data` | `/api/products` |
| `/ApiGeneration/cart` | `/api/cart` |
| `/ApiGeneration/orders` | `/api/orders` |
| `/api/auth/...` | `/api/auth/...` (same) |

---

## 🔧 SETUP STEPS

### Step 1: Install packages
```bash
npm install next-auth zustand
```

### Step 2: Add NEXTAUTH_SECRET to .env.local
```
NEXTAUTH_SECRET=any-random-string-at-least-32-chars-long
NEXTAUTH_URL=http://localhost:3000
```

### Step 3: Configure tsconfig.json paths
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Step 4: next.config.js — nothing special needed for Pages Router
```js
/** @type {import('next').NextConfig} */
const nextConfig = {};
module.exports = nextConfig;
```

---

## 🚀 URL MAP (what URL each file serves)

| File | URL |
|------|-----|
| `pages/index.tsx` | `/` |
| `pages/login.tsx` | `/login` |
| `pages/product/index.tsx` | `/product` |
| `pages/product/[id].tsx` | `/product/1`, `/product/5`, etc. |
| `pages/cart.tsx` | `/cart` |
| `pages/orders.tsx` | `/orders` |
| `pages/api/products/index.js` | `/api/products` |
| `pages/api/cart/index.js` | `/api/cart` |
| `pages/api/orders/index.js` | `/api/orders` |
| `pages/api/auth/[...nextauth].js` | `/api/auth/*` (all NextAuth routes) |
