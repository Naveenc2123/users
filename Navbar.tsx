// components/Navbar.tsx
//
// KEY DIFFERENCES from App Router version:
//   1. useRouter from "next/router"     (NOT "next/navigation")
//   2. usePathname() doesn't exist in Pages Router
//      → replaced with router.pathname which gives the same value
//   3. No "use client" directive needed (Pages Router is client by default)

import Link                          from "next/link";
import { useSession, signOut }       from "next-auth/react";
import { useRouter }                 from "next/router"; // ← next/router
import { useState }                  from "react";
import useStore                      from "@/store/store";

export default function Navbar() {
  const { data: session }  = useSession();
  const router             = useRouter();
  const pathname           = router.pathname; // ← replaces usePathname()
  const [isOpen, setIsOpen] = useState(false);

  const userId    = (session?.user as any)?.id?.toString() || session?.user?.email || "";
  const cartCount = useStore((s) => s.getCartCount(userId));

  const handleLogout = () => signOut({ callbackUrl: "/" });

  // Helper: returns bold blue class for the active route, grey otherwise
  const linkClass = (path: string) =>
    `text-sm font-medium transition-colors ${
      pathname === path ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-blue-300 shadow-md p-4 border-b border-blue-200 sticky w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Username */}
        <div className="font-bold text-xl text-gray-800">
          {session?.user?.name ? <span>👋 {session.user.name}</span> : <span>Lingopolo</span>}
        </div>

        {/* Hamburger for mobile */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700 focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            }
          </svg>
        </button>

        {/* Nav Links */}
        <div className={`${isOpen ? "flex absolute top-16 left-0 w-full bg-blue-400 p-4 z-50 flex-col gap-3 border-b border-blue-300" : "hidden"} md:flex md:flex-row md:items-center md:gap-6 md:static md:bg-transparent md:p-0`}>
          <Link href="/"        className={linkClass("/")}>Home</Link>
          <Link href="/product" className={linkClass("/product")}>Products</Link>

          {session && (
            <>
              <Link href="/orders" className={linkClass("/orders")}>Orders</Link>

              {/* Cart icon with badge */}
              <Link href="/cart" className={`relative ${linkClass("/cart")}`}>
                <span className="text-xl">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
            </>
          )}

          {session ? (
            <button onClick={handleLogout} className="text-sm text-red-600 font-medium hover:text-red-800">Logout</button>
          ) : (
            <button onClick={() => router.push("/login")} className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700">Login</button>
          )}
        </div>
      </div>
    </nav>
  );
}
