import { ArrowUpRight, CircleCheck, ClipboardList } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { resellerWhatsAppUrl } from "@/lib/reseller"

const requirements = [
  "Lokasi usaha dan ketersediaan cakupan hotspot.",
  "Skema modal, margin, dan pembayaran voucher.",
  "Kebutuhan perangkat atau koneksi di lokasi.",
  "Kelengkapan administrasi kemitraan.",
]

export function ResellerRequirements() {
  return (
    <section
      id="syarat-reseller"
      aria-labelledby="reseller-requirements-heading"
      className="page-container"
    >
      <Card className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div data-reveal className="space-y-5">
          <div className="space-y-3">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <ClipboardList aria-hidden="true" className="size-5" />
            </span>
            <h2
              id="reseller-requirements-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Siap Jadi Mitra Familinet?
            </h2>
            <p className="max-w-2xl leading-relaxed text-muted-foreground">
              Tidak perlu bingung harus mulai dari mana. Tim Familinet siap
              membantu Anda mengetahui kebutuhan untuk memulai.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {requirements.map((requirement) => (
              <li key={requirement} className="flex items-start gap-2 text-sm">
                <CircleCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                <span>{requirement}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            Konsultasikan lokasi dan rencana usaha Anda sebelum bergabung.
          </p>
        </div>
        <a
          data-reveal
          href={resellerWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: "lg", className: "w-full lg:w-auto" })}
        >
          Konsultasikan Usaha Saya <ArrowUpRight aria-hidden="true" />
        </a>
      </Card>
      <ScrollReveal scopeId="syarat-reseller" />
    </section>
  )
}
