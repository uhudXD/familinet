import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export function AboutHero() {
  return (
    <header className="page-container">
      <div className="grid items-center gap-8 rounded-3xl bg-muted/50 p-6 sm:p-10 md:grid-cols-2 lg:px-14">
        <div className="hero-copy-reveal space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Tentang Familinet
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Kami ingin internet rumah terasa mudah sejak awal, dari memilih
            paket hingga menyiapkan koneksi untuk seisi rumah.
          </p>
          <Link
            href="/paket"
            prefetch={false}
            className={buttonVariants({ size: "lg" })}
          >
            Lihat Paket <ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Link>
        </div>
        <Image
          src="/images/about-familinet-mascot.webp"
          alt="Maskot Familinet menyapa di antara rumah-rumah yang terhubung"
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
