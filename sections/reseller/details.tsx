import {
  BedDouble,
  Building2,
  ClipboardList,
  Store,
  Smartphone,
  Utensils,
  UsersRound,
} from "lucide-react"
import Image from "next/image"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"
import mascot from "@/public/images/familinet-house-mascot.webp"

const audiences = [
  { icon: Store, label: "Warung" },
  { icon: Smartphone, label: "Konter pulsa" },
  { icon: BedDouble, label: "Kos-kosan" },
  { icon: Utensils, label: "Kantin" },
  { icon: Building2, label: "Tempat usaha" },
  { icon: UsersRound, label: "Ruang berkumpul warga" },
]

const detailsToConfirm = [
  "Cakupan hotspot di lokasi usaha",
  "Margin, modal awal, dan cara pembayaran voucher",
  "Koneksi atau alat yang dibutuhkan di lokasi",
  "Persyaratan administrasi yang berlaku",
]

export function ResellerDetails() {
  return (
    <section
      id="syarat-reseller"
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
              Cocok buat siapa?
            </h2>
            <p className="text-muted-foreground sm:text-lg">
              Buat tempat usaha atau ruang berkumpul yang sering didatangi
              orang.
            </p>
          </div>

          <Card data-reveal className="space-y-5 p-5 sm:p-7">
            <h3 className="text-lg font-semibold">Bisa mulai dari tempat seperti:</h3>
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

          <Card data-reveal className="space-y-4 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <ClipboardList aria-hidden="true" className="size-6 text-primary" />
              <h3 className="text-lg font-semibold">Syarat yang perlu dicek</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tim Familinet akan mengonfirmasi detail ini sebelum kerja sama
              dimulai.
            </p>
            <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {detailsToConfirm.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {detail}
                </li>
              ))}
            </ul>
          </Card>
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
            Warung, konter, kos, dan tempat berkumpul bisa menanyakan peluang
            reseller di area masing-masing.
          </p>
        </div>
      </div>
      <ScrollReveal scopeId="syarat-reseller" />
    </section>
  )
}
