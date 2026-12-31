import { ArrowUpRight, MessageCircle } from "lucide-react"
import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import { supportWhatsAppUrl } from "@/lib/support"

export function SupportHero() {
  return (
    <header className="page-container">
      <div className="grid items-center gap-8 rounded-3xl bg-muted/50 p-6 sm:p-10 md:grid-cols-2 lg:px-14">
        <div className="hero-copy-reveal space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Pusat Bantuan Familinet
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Butuh bantuan dengan Wi-Fi, tagihan, atau pemasangan? Cari
            jawabannya di sini atau langsung hubungi tim kami.
          </p>
          <a
            href={supportWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            <MessageCircle aria-hidden="true" />
            Chat WhatsApp
            <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
          </a>
        </div>
        <Image
          src="/images/support/help-mascot.webp"
          alt="Maskot rumah Familinet memakai headphone layanan pelanggan dan menyapa"
          loading="eager"
          fetchPriority="high"
          width={900}
          height={675}
          sizes="(min-width: 1440px) 650px, (min-width: 768px) 45vw, 90vw"
          className="h-auto w-full hero-image-reveal rounded-2xl [--hero-reveal-radius:var(--radius-2xl)]"
        />
      </div>
    </header>
  )
}
