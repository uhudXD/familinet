import { ArrowUpRight, Store } from "lucide-react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { resellerWhatsAppUrl } from "@/lib/reseller"
import banner from "@/public/images/familinet-reseller-hero.webp"

export function ResellerHero() {
  return (
    <section
      id="reseller-hero"
      aria-labelledby="reseller-heading"
      className="page-container scroll-mt-24"
    >
      <div className="hero-image-reveal relative isolate flex min-h-[36rem] items-end overflow-hidden rounded-3xl bg-foreground [--hero-reveal-radius:var(--radius-3xl)] sm:min-h-[32rem] sm:items-center">
        <Image
          src={banner}
          alt="Maskot Familinet bersama pemilik warung dan voucher Wi-Fi untuk reseller"
          sizes="(min-width: 1440px) 1392px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          preload
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-[72%_center] sm:object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-foreground via-foreground/85 via-45% to-transparent sm:bg-linear-to-r sm:from-foreground sm:via-foreground/85 sm:via-55% sm:to-transparent"
        />
        <div className="hero-copy-reveal max-w-3xl space-y-5 p-6 text-background sm:p-10 lg:p-14">
          <Badge className="gap-1.5">
            <Store aria-hidden="true" data-icon="inline-start" />
            Peluang usaha Familinet
          </Badge>
          <h1
            id="reseller-heading"
            className="text-4xl leading-tight font-semibold tracking-tight sm:text-6xl"
          >
            Jualan voucher WiFi bareng Familinet
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-background/85 sm:text-xl">
            Punya warung, konter, atau kos? Tambah pilihan dagangan yang ringkas
            dan bisa ditawarkan sesuai kebutuhan pelanggan.
          </p>
          <a
            href={resellerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            Mau Jadi Reseller <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
