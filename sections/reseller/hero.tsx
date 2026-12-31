import { ArrowDown, ArrowUpRight, Store } from "lucide-react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { SectionLink } from "@/components/section-link"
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
          className="absolute inset-0 -z-10 bg-foreground/90 md:bg-transparent md:bg-linear-to-r md:from-foreground md:via-foreground/85 md:via-55% md:to-transparent"
        />
        <div className="hero-copy-reveal max-w-3xl space-y-5 p-6 text-background sm:p-10 lg:p-14">
          <Badge className="gap-1.5">
            <Store aria-hidden="true" data-icon="inline-start" />
            Peluang Usaha Bersama Familinet
          </Badge>
          <h1
            id="reseller-heading"
            className="text-4xl leading-tight font-semibold tracking-tight sm:text-6xl"
          >
            Tambah Dagangan, Buka Peluang Penghasilan!
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-background/85 sm:text-xl">
            Jadi reseller voucher WiFi Familinet dan hadirkan akses internet
            terjangkau untuk pelanggan di sekitarmu. Cocok untuk warung, konter
            pulsa, kos-kosan, dan berbagai usaha lokal.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={resellerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              Gabung Jadi Reseller <ArrowUpRight aria-hidden="true" />
            </a>
            <SectionLink
              href="#reseller-voucher-pilihan"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Lihat Pilihan Voucher <ArrowDown aria-hidden="true" />
            </SectionLink>
          </div>
          <p className="text-sm font-medium text-background/85 sm:text-base">
            Voucher mulai Rp2.000 <span aria-hidden="true">•</span> Pilihan
            durasi beragam <span aria-hidden="true">•</span> Cocok untuk usaha
            lokal
          </p>
        </div>
      </div>
    </section>
  )
}
