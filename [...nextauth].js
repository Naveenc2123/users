// pages/api/auth/[...nextauth].js
//
// This file handles ALL NextAuth routes automatically:
//   /api/auth/signin
//   /api/auth/signout
//   /api/auth/callback/credentials
//   /api/auth/session
//   etc.
//
// The filename "[...nextauth]" is a Next.js "catch-all" route.
// It catches any path that starts with /api/auth/
//
// In App Router this was: app/api/auth/[...nextauth]/route.js
// In Pages Router it is:  pages/api/auth/[...nextauth].js  ← THIS FILE

import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// NextAuth(authOptions) returns a request handler function
// We export it as default - Next.js will call it for every /api/auth/* request
export default NextAuth(authOptions);
