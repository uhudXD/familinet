import { Coins, Repeat2, Store, WalletCards } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"

const benefits = [
  {
    icon: Coins,
    title: "Mulai dari Rp2.000",
    description:
      "Pilihan voucher dengan harga terjangkau untuk kebutuhan akses yang berbeda.",
  },
  {
    icon: WalletCards,
    title: "Ringkas ditawarkan",
    description:
      "Tambah pilihan dagangan tanpa menambah barang besar yang perlu dipajang.",
  },
  {
    icon: Repeat2,
    title: "Banyak pilihan durasi",
    description:
      "Tersedia akses dari 3 jam sampai 30 hari, pelanggan bisa memilih sesuai kebutuhannya.",
  },
  {
    icon: Store,
    title: "Cocok untuk usaha lokal",
    description:
      "Warung, konter pulsa, kos, dan kantin dapat menanyakan peluang kemitraan ini.",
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
          Kenapa asyik dijual?
        </h2>
        <p className="text-muted-foreground sm:text-lg">
          Tambah pilihan layanan yang praktis untuk orang-orang di sekitar
          tempat usahamu.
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
      <p
        data-reveal
        className="mt-5 text-center text-sm text-muted-foreground"
      >
        Margin reseller, modal awal, dan sistem pembayaran dibicarakan langsung
        sebelum bergabung.
      </p>
      <ScrollReveal scopeId="kenapa-reseller" />
    </section>
  )
}
