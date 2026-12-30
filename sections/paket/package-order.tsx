import Image from "next/image"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"
import { SubscriptionForm } from "@/sections/home/subscription-form"

export const packageOrderSectionId = "pesan-paket"

export function PackageOrder() {
  return (
    <section
      id={packageOrderSectionId}
      aria-labelledby="package-order-heading"
      className="page-container grid scroll-mt-16 items-center md:scroll-mt-24 md:grid-cols-2 max-w-7xl"
    >
      <div data-reveal className="max-w-xl space-y-3">
        <h2
          id="package-order-heading"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Pesan paket internet rumah
        </h2>
        <p className="leading-relaxed text-muted-foreground sm:text-lg">
          Pilih paket dan masukkan alamat pemasangan. Kirim draf pesan lewat
          WhatsApp agar tim Familinet bisa mengonfirmasi ketersediaannya.
        </p>
        <Image
          src="/images/subscription/whatsapp.webp"
          alt="Ilustrasi menghubungi Familinet melalui WhatsApp"
          width={320}
          height={160}
          className="hidden h-auto w-full max-w-72 md:block"
        />
      </div>

      <Card
        data-reveal
        className="bg-pricing-card bg-gradient-card-light p-6 sm:p-8"
      >
        <SubscriptionForm />
      </Card>

      <ScrollReveal scopeId={packageOrderSectionId} />
    </section>
  )
}
