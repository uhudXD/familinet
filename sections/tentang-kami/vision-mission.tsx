import { Card } from "@/components/ui/card"

export function VisionMission() {
  return (
    <section aria-labelledby="vision-mission-heading" className="space-y-4">
      <h2
        id="vision-mission-heading"
        data-reveal
        className="text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        Visi dan Misi
      </h2>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <Card data-reveal className="space-y-2 p-5 sm:p-6">
          <h3 className="text-lg font-semibold">Visi</h3>
          <p className="leading-relaxed text-muted-foreground">
            Menjadi pilihan internet rumah yang terjangkau dan mudah diakses
            untuk keluarga di lingkungan yang kami layani.
          </p>
        </Card>
        <Card data-reveal className="space-y-2 p-5 sm:p-6">
          <h3 className="text-lg font-semibold">Misi</h3>
          <ul className="list-disc space-y-2 ps-5 leading-relaxed text-muted-foreground">
            <li>
              Menawarkan pilihan paket sesuai kebutuhan dan anggaran rumah
              tangga.
            </li>
            <li>
              Memudahkan pelanggan memahami paket, mendaftar, dan mengatur
              pemasangan.
            </li>
            <li>
              Mendampingi pelanggan saat membutuhkan informasi atau bantuan
              teknis.
            </li>
          </ul>
        </Card>
      </div>
    </section>
  )
}
