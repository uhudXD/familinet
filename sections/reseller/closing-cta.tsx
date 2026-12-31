import { ArrowUpRight } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { buttonVariants } from "@/components/ui/button"
import { resellerWhatsAppUrl } from "@/lib/reseller"

export function ResellerClosingCta() {
  return (
    <section
      id="daftar-reseller"
      aria-labelledby="reseller-cta-heading"
      className="page-container"
    >
      <div className="rounded-3xl border border-border bg-cta-mesh px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
        <div data-reveal className="mx-auto max-w-3xl space-y-4 text-center">
          <h2
            id="reseller-cta-heading"
            className="text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            Yuk tambah daganganmu.
          </h2>
          <p className="text-muted-foreground sm:text-lg">
            Tanya skema reseller, margin, dan cakupan hotspot. Tanya dulu juga
            boleh.
          </p>
          <a
            href={resellerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            Daftar via WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <ScrollReveal scopeId="daftar-reseller" />
    </section>
  )
}
