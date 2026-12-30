import { ArrowDown, ArrowUpRight } from "lucide-react"
import Image from "next/image"

import { PoweredBy } from "@/components/powered-by"
import { SectionLink } from "@/components/section-link"
import { buttonVariants } from "@/components/ui/button"
import { whatsappUrl } from "@/lib/whatsapp"
import heroBanner from "@/public/images/familinet-malam-menonton.webp"
import styles from "./hero.module.css"

export function Hero() {
  return (
    <section className="page-container">
      <div
        className={`hero-image-reveal relative isolate flex min-h-[32rem] items-end overflow-hidden rounded-3xl sm:min-h-[36rem] lg:min-h-[40rem] ${styles.banner}`}
      >
        <div className="absolute inset-0 -z-20">
          <Image
            src={heroBanner}
            placeholder="blur"
            alt="Keluarga menikmati internet rumah Familinet bersama router Wi-Fi"
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1440px) 1392px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            className={`absolute inset-0 size-full object-cover object-[85%_center] lg:object-center ${styles.bannerImage}`}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-foreground via-foreground/85 to-transparent max-sm:via-55% sm:bg-linear-to-tr sm:from-foreground/95 sm:via-foreground/45"
        />
        <div className="flex max-w-2xl flex-col items-start gap-4 p-6 text-background sm:gap-5 sm:p-10 lg:p-14">
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
            Internet rumah <br />
            untuk seisi keluarga.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-background/90 sm:text-lg">
            Dari kelas online hingga nonton bareng, nikmati koneksi Familinet
            yang mendukung aktivitas digital seluruh keluarga.
          </p>
          <PoweredBy eager />
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <SectionLink
              href="#paket"
              className={buttonVariants({ size: "lg" })}
            >
              Lihat Paket
              <ArrowDown aria-hidden="true" />
            </SectionLink>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Hubungi Kami
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
