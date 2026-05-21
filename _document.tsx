// pages/_document.tsx
//
// _document.tsx is where you put the <html>, <head>, and <body> tags.
// It only runs on the SERVER (not in the browser).
// Think of it as the outer HTML shell of your app.
//
// In App Router, this was handled by the <html> and <body> in layout.tsx.
// In Pages Router, this is a separate _document.tsx file.

import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* 
          Put global <meta> tags, font links, etc. here.
          Do NOT put page-specific titles here - use next/head in each page.
        */}
      </Head>
      <body>
        {/* Main renders the current page component */}
        <Main />
        {/* NextScript injects Next.js scripts (required) */}
        <NextScript />
      </body>
    </Html>
  );
}
