import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, MapPinCheckInside } from "lucide-react"

import { InteractiveServiceMap } from "@/components/maps/interactive-service-map"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { whatsappUrl } from "@/lib/whatsapp"

const coverageWhatsAppUrl = new URL(whatsappUrl)
coverageWhatsAppUrl.searchParams.set(
  "text",
  "Halo Familinet, saya ingin mengecek ketersediaan jaringan untuk alamat berikut: "
)

export const metadata: Metadata = {
  title: "Area Layanan | Familinet",
  robots: { index: false, follow: true },
}

export default function Page() {
  return (
    <main className="page-content" aria-label="Area Layanan">
      <section className="page-container grid gap-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Cek Ketersediaan</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            WiFi Familinet sudah menjangkau rumahmu?
          </h1>
          <p className="mt-3 text-muted-foreground">
            Lihat posisi jaringan Familinet sebagai gambaran awal. Untuk tahu
            apakah WiFi bisa dipasang di rumahmu, kirim alamat atau pin lokasi
            agar tim kami bisa mengeceknya.
          </p>
        </div>
        <InteractiveServiceMap />
      </section>

      <section className="page-container">
        <Card className="grid gap-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
              <MapPinCheckInside aria-hidden="true" className="size-4" />
              Cek lokasi pemasangan
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Kirim lokasi, kami bantu cek
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Setiap alamat punya kondisi jaringan yang berbeda. Bagikan alamat
              atau pin lokasimu lewat WhatsApp agar tim Familinet bisa
              memastikan ketersediaan pemasangan di rumah atau tempat usahamu.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href={coverageWhatsAppUrl.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              Tanya Ketersediaan
              <ArrowUpRight aria-hidden="true" />
            </a>
            <Link
              href="/paket"
              prefetch={false}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Lihat Pilihan Paket
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </section>
    </main>
  )
}
