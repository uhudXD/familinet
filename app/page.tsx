import { Suspense } from "react"

import { pageMetadata, siteIsIndexable, siteOrigin } from "@/lib/site"
import { ClosingCta } from "@/sections/shared/closing-cta"
import { Faq } from "@/sections/home/faq"
import { Hero } from "@/sections/home/hero"
import { Pricing } from "@/sections/shared/pricing"
import { SubscriptionSteps } from "@/sections/home/subscription-steps"
import { WhyFamilinet } from "@/sections/home/why-familinet"

export const metadata = pageMetadata("/")

export default function Page() {
  const structuredData =
    siteIsIndexable
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${siteOrigin}/#organization`,
              name: "Familinet",
              url: `${siteOrigin}/`,
              logo: `${siteOrigin}/logo/familinet-underline.webp`,
            },
            {
              "@type": "WebSite",
              name: "Familinet",
              url: `${siteOrigin}/`,
              inLanguage: "id",
              publisher: { "@id": `${siteOrigin}/#organization` },
            },
          ],
        }
      : null

  return (
    <main className="page-content">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <Hero />
      <WhyFamilinet />
      <Suspense
        fallback={<div aria-hidden="true" className="h-[29rem] md:h-[30rem]" />}
      >
        <Pricing showSpeedNote />
      </Suspense>
      <Suspense
        fallback={<div aria-hidden="true" className="h-[29rem] md:h-[30rem]" />}
      >
        <Pricing variant="voucher" />
      </Suspense>
      <Suspense>
        <SubscriptionSteps />
      </Suspense>
      <Suspense>
        <Faq />
      </Suspense>
      <Suspense>
        <ClosingCta />
      </Suspense>
    </main>
  )
}
