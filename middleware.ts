// middleware.ts
// Place this file at the ROOT of your project (same level as pages/ folder)
//
// This file protects routes — unauthenticated users get redirected to /login
//
// DIFFERENCE from App Router version:
//   App Router  → same syntax works
//   Pages Router → same syntax works (middleware is not router-specific)
//
// The middleware runs on the EDGE (before the page loads).
// If the user is not logged in and tries to visit /cart or /orders,
// NextAuth automatically redirects them to /login.

export { default } from "next-auth/middleware";

export const config = {
  // List every route that requires login
  matcher: [
    "/cart",    // cart page requires login
    "/orders",  // orders page requires login
  ],
};
