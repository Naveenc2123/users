// pages/_app.tsx
//
// This is the equivalent of app/layout.tsx in the App Router.
// In the Pages Router every page is wrapped by _app.tsx automatically.
//
// KEY DIFFERENCES from App Router layout.tsx:
//   1. No <html> or <body> tags here (those stay in pages/_document.tsx)
//   2. Props are { Component, pageProps } — Component = the current page
//   3. SessionProvider must wrap here (not in a separate Providers.js)
//   4. useRouter() works here but we use router.pathname to detect login page
//   5. Import CSS here (globals.css)

import type { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react";
import { useRouter } from "next/router"; // ← next/router (NOT next/navigation)
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

export default function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const router = useRouter();

  // Hide Navbar and Footer on the login page
  const isLoginPage = router.pathname === "/login";

  return (
    // SessionProvider makes useSession() work in every page/component
    // We pass session from pageProps so server-side session works correctly
    <SessionProvider session={session}>
      {!isLoginPage && <Navbar />}
      <Component {...pageProps} />
      {!isLoginPage && <Footer />}
    </SessionProvider>
  );
}
