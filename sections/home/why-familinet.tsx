import {
  Infinity as InfinityIcon,
  MessagesSquare,
  UsersRound,
} from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

const reasons = [
  {
    icon: InfinityIcon,
    title: "Kuota tanpa batas",
    description:
      "Pakai untuk belajar, kerja, dan hiburan tanpa perlu menghitung sisa kuota.",
  },
  {
    icon: UsersRound,
    title: "Paketnya pas",
    description:
      "Pilih Basic, Family, atau Platinum sesuai jumlah perangkat dan aktivitas di rumah.",
  },
  {
    icon: MessagesSquare,
    title: "Gampang dihubungi",
    description:
      "Butuh bantuan soal paket, pemasangan, atau kendala layanan? Tim Familinet siap dihubungi lewat WhatsApp.",
  },
]

export function WhyFamilinet() {
  return (
    <section
      id="kenapa-familinet"
      aria-labelledby="why-familinet-heading"
      className="page-container"
    >
      <div className="rounded-3xl bg-muted/40 px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div data-reveal className="mx-auto mb-7 max-w-2xl space-y-3 text-center">
          <Badge>Kenapa Familinet?</Badge>
          <h2
            id="why-familinet-heading"
            className="text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            WiFi rumah yang pas untuk keluarga
          </h2>
          <p className="text-muted-foreground sm:text-lg">
            Tanpa batas kuota, pilihan paket untuk berbagai kebutuhan, dan tim yang mudah dihubungi.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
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
      </div>
      <ScrollReveal scopeId="kenapa-familinet" />
    </section>
  )
}
