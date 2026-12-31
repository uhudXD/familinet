import { ArrowUpRight, MapPinCheck, MessageCircle, TicketCheck } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"
import { resellerWhatsAppUrl } from "@/lib/reseller"

const steps = [
  {
    icon: MessageCircle,
    title: "Chat kami",
    description: "Kirim nama dan lokasi tempat usahamu lewat WhatsApp.",
  },
  {
    icon: MapPinCheck,
    title: "Cek cakupan hotspot",
    description:
      "Tim Familinet akan membantu memastikan ketersediaan hotspot di lokasimu.",
  },
  {
    icon: TicketCheck,
    title: "Mulai jualan",
    description:
      "Setelah skema kerja sama disepakati, ikuti arahan tim untuk mendapatkan voucher.",
  },
]

export function ResellerHowToJoin() {
  return (
    <section
      id="cara-jadi-reseller"
      aria-labelledby="reseller-steps-heading"
      className="page-container"
    >
      <div data-reveal className="mx-auto max-w-2xl space-y-3 text-center">
        <h2
          id="reseller-steps-heading"
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          Cara gabung
        </h2>
        <p className="text-muted-foreground sm:text-lg">
          Mulai dengan menanyakan ketersediaan dan skema reseller di lokasimu.
        </p>
      </div>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, description }, index) => (
          <li key={title} data-reveal>
            <Card className="h-full space-y-4 p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Langkah {index + 1}
              </span>
              <Icon aria-hidden="true" className="size-8 text-primary" />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ol>
      <a
        data-reveal
        href={resellerWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto mt-6 flex w-fit items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"
      >
        Tanya cara bergabung <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
      <ScrollReveal scopeId="cara-jadi-reseller" />
    </section>
  )
}
