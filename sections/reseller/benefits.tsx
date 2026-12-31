import { Coins, PackagePlus, Repeat2, TrendingUp } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"

const benefits = [
  {
    icon: Coins,
    title: "Harga Ramah di Kantong",
    description:
      "Voucher mulai dari Rp2.000, cocok untuk berbagai kebutuhan dan anggaran pelanggan.",
  },
  {
    icon: PackagePlus,
    title: "Praktis untuk Dijual",
    description:
      "Tambah pilihan dagangan tanpa membutuhkan banyak ruang penyimpanan.",
  },
  {
    icon: Repeat2,
    title: "Pilihan Voucher Beragam",
    description:
      "Tersedia akses dari 3 jam sampai 30 hari, pelanggan bisa memilih sesuai kebutuhannya.",
  },
  {
    icon: TrendingUp,
    title: "Peluang Penghasilan Tambahan",
    description:
      "Manfaatkan usaha yang sudah Anda jalankan untuk membuka peluang penghasilan baru.",
  },
]

export function ResellerBenefits() {
  return (
    <section
      id="kenapa-reseller"
      aria-labelledby="reseller-benefits-heading"
      className="page-container"
    >
      <div data-reveal className="mx-auto max-w-2xl space-y-3 text-center">
        <h2
          id="reseller-benefits-heading"
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          Usaha Sederhana, Peluang Lebih Luas
        </h2>
        <p className="text-muted-foreground sm:text-lg">
          Jadikan kebutuhan internet sehari-hari sebagai peluang baru untuk
          usaha Anda.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {benefits.map(({ icon: Icon, title, description }) => (
          <Card
            key={title}
            data-reveal
            className="space-y-4 p-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-md sm:p-6"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          </Card>
        ))}
      </div>
      <ScrollReveal scopeId="kenapa-reseller" />
    </section>
  )
}
