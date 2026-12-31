import Image from "next/image"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"
import { SubscriptionForm } from "@/sections/home/subscription-form"

const steps = [
  {
    id: "paket",
    illustration: "/images/subscription/pilih-paket.webp",
    title: "Pilih paket",
    description:
      "Bandingkan kecepatan dan jumlah perangkat, lalu pilih paket WiFi rumah sesuai aktivitas keluarga.",
  },
  {
    id: "whatsapp",
    illustration: "/images/subscription/whatsapp.webp",
    title: "Hubungi via WhatsApp",
    description:
      "Kirim nama paket dan alamat pemasangan. Tim Familinet akan membantu mengecek ketersediaan layanan.",
  },
  {
    id: "pemasangan",
    illustration: "/images/subscription/pemasangan.webp",
    title: "Jadwalkan pemasangan",
    description:
      "Setelah ketersediaan dikonfirmasi, sepakati hari dan jam pemasangan dengan tim Familinet.",
  },
]

export function SubscriptionSteps() {
  return (
    <section
      id="cara-berlangganan"
      aria-labelledby="subscription-heading"
      className="page-container scroll-mt-16 defer-section-layout [--section-estimate:76rem] md:scroll-mt-24 md:[--section-estimate:33rem]"
    >
      <h2
        id="subscription-heading"
        data-reveal
        className="text-center text-3xl font-semibold tracking-tight sm:text-5xl"
      >
        Cara Berlangganan WiFi Familinet
      </h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3 md:items-center md:gap-6">
        {steps.map((step, index) => {
          return (
            <li key={step.id} data-reveal className="group/step">
              <Card className="flex min-h-72 flex-col items-start gap-4 bg-pricing-card bg-gradient-card-light p-6 group-hover/step:border-primary/30 group-hover/step:shadow-md motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover/step:-translate-y-1 md:p-7">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Langkah {index + 1}
                </span>
                <Image
                  src={step.illustration}
                  alt={`Ilustrasi langkah ${step.title}`}
                  width={320}
                  height={160}
                  className="h-auto w-full max-w-80 self-center"
                />
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {step.id === "whatsapp" && <SubscriptionForm />}
              </Card>
            </li>
          )
        })}
      </ol>
      <ScrollReveal scopeId="cara-berlangganan" />
    </section>
  )
}
