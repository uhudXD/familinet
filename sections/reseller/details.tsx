import {
  BedDouble,
  Building2,
  ArrowUpRight,
  Store,
  Smartphone,
  Utensils,
  UsersRound,
} from "lucide-react"
import Image from "next/image"

import { ScrollReveal } from "@/components/scroll-reveal"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { resellerWhatsAppUrl } from "@/lib/reseller"
import mascot from "@/public/images/familinet-house-mascot.webp"

const audiences = [
  { icon: Store, label: "Warung" },
  { icon: Smartphone, label: "Konter pulsa" },
  { icon: BedDouble, label: "Kos-kosan" },
  { icon: Utensils, label: "Kantin" },
  { icon: Building2, label: "Usaha lokal" },
  { icon: UsersRound, label: "Lingkungan warga" },
]

export function ResellerDetails() {
  return (
    <section
      id="tempat-usaha-reseller"
      aria-labelledby="reseller-details-heading"
      className="page-container"
    >
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:gap-12">
        <div className="space-y-6">
          <div data-reveal className="max-w-2xl space-y-3">
            <h2
              id="reseller-details-heading"
              className="text-3xl font-semibold tracking-tight sm:text-5xl"
            >
              Tempat Usahamu Bisa Jadi Peluang Baru!
            </h2>
            <p className="text-muted-foreground sm:text-lg">
              Manfaatkan lokasi dan pelanggan yang sudah ada untuk menawarkan
              voucher WiFi Familinet.
            </p>
          </div>

          <Card data-reveal className="space-y-5 p-5 sm:p-7">
            <h3 className="text-lg font-semibold">Cocok untuk berbagai usaha lokal</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {audiences.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-sm font-medium">{label}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div data-reveal className="space-y-2">
            <p className="text-sm text-muted-foreground sm:text-base">
              Punya tempat usaha lainnya? Yuk, konsultasikan dengan kami!
            </p>
            <a
              href={resellerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "link", className: "h-auto px-0" })}
            >
              Konsultasi lewat WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          data-reveal
          className="relative isolate grid min-h-80 place-items-center overflow-hidden rounded-3xl bg-cta-mesh px-5 py-6 sm:min-h-[28rem] lg:min-h-[34rem]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] bottom-[12%] -z-10 aspect-square rounded-full bg-primary/10 blur-3xl"
          />
          <Image
            src={mascot}
            alt="Maskot Familinet menyapa calon mitra reseller sambil membawa router Wi-Fi"
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 90vw"
            className="h-auto w-full max-w-[30rem] drop-shadow-sm"
          />
          <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">
            Usaha lokal seperti milikmu bisa membuka peluang baru bersama
            Familinet.
          </p>
        </div>
      </div>
      <ScrollReveal scopeId="syarat-reseller" />
    </section>
  )
}
