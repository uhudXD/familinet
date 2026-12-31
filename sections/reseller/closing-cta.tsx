import { ArrowUpRight } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Badge } from "@/components/ui/badge"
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
          <Badge>Saatnya Buka Peluang Baru</Badge>
          <h2
            id="reseller-cta-heading"
            className="text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            Usahamu Sudah Ada. Peluangnya Bisa Bertambah!
          </h2>
          <p className="text-muted-foreground sm:text-lg">
            Jadikan kebutuhan internet di sekitarmu sebagai peluang usaha
            bersama Familinet. Mulai dari tempat usahamu, mulai dengan langkah
            sederhana.
          </p>
          <a
            href={resellerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            Yuk, Gabung Jadi Reseller! <ArrowUpRight aria-hidden="true" />
          </a>
          <p className="text-sm font-medium text-muted-foreground">
            WhatsApp: 085281459626
          </p>
          <p className="text-sm text-muted-foreground">
            Familinet — Sahabat Koneksi, Sahabat Usaha.
          </p>
        </div>
      </div>
      <ScrollReveal scopeId="daftar-reseller" />
    </section>
  )
}
