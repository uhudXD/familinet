import type { Metadata } from "next"

import "./globals.css"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { siteIsIndexable } from "@/lib/site"

export const metadata: Metadata = {
  verification: {
    google: "mhqW4_C1IVgJbsUGMswL-zTEI0qp7g5FzFxKU95PTaM",
  },
  robots: siteIsIndexable ? undefined : { index: false, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className="antialiased motion-safe:scroll-smooth"
    >
      <body id="top" className="flex min-h-svh flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
