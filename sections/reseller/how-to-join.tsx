import { ArrowUpRight, MapPinCheck, MessageCircle, TicketCheck } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { resellerWhatsAppUrl } from "@/lib/reseller"

const steps = [
  {
    icon: MessageCircle,
    title: "Hubungi Kami",
    description:
      "Ceritakan jenis usaha dan lokasi Anda melalui WhatsApp.",
  },
  {
    icon: MapPinCheck,
    title: "Kenali Skema Reseller",
    description:
      "Tim Familinet membantu mengecek cakupan hotspot serta menjelaskan skema dan kebutuhan kemitraan.",
  },
  {
    icon: TicketCheck,
    title: "Siap Mulai Jualan",
    description:
      "Setelah persyaratan terpenuhi dan kerja sama disepakati, mulai tawarkan voucher Familinet kepada pelanggan Anda.",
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
          Mulai Jualan dalam 3 Langkah
        </h2>
        <p className="text-muted-foreground sm:text-lg">
          Perjalanan menjadi reseller Familinet dimulai dari satu percakapan.
        </p>
      </div>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, description }, index) => (
          <li key={title} data-reveal>
            <Card className="h-full space-y-4 p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {String(index + 1).padStart(2, "0")}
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
        className={buttonVariants({ size: "lg", className: "mx-auto mt-6 w-fit" })}
      >
        Mulai Langkah Pertamamu <ArrowUpRight aria-hidden="true" />
      </a>
      <ScrollReveal scopeId="cara-jadi-reseller" />
    </section>
  )
}
