import type { Metadata } from "next"

import "./globals.css"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { siteIsIndexable } from "@/lib/site"
import Script from "next/script"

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
        <WhatsAppWidget />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', { anonymize_ip: true });`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
