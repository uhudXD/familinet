import { ArrowRight, House } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export function NotFoundHero() {
  return (
    <section aria-labelledby="not-found-heading" className="page-container">
      <div className="grid justify-items-center gap-4 rounded-3xl bg-muted/50 px-4 py-6 text-center sm:gap-6 sm:p-10">
        <Image
          src="/images/familinet-404.webp"
          alt="Ilustrasi router Wi-Fi mencari halaman Familinet"
          width={840}
          height={560}
          sizes="(min-width: 640px) 420px, calc(100vw - 64px)"
          className="h-auto w-full max-w-[420px] hero-image-reveal rounded-2xl [--hero-reveal-radius:var(--radius-2xl)]"
        />
        <div className="grid hero-copy-reveal justify-items-center gap-3">
          <h1
            id="not-found-heading"
            className="grid gap-2 text-2xl font-semibold tracking-tight sm:text-4xl"
          >
            <span className="text-7xl leading-none font-bold text-primary sm:text-8xl lg:text-9xl">
              404
            </span>
            Halaman tidak ditemukan
          </h1>
          <p className="max-w-md leading-relaxed text-muted-foreground sm:text-lg">
            Tautan ini mungkin sudah berubah. Kembali ke Beranda atau kunjungi
            Pusat Bantuan jika kamu masih mencari informasi.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
            <Link href="/" className={buttonVariants({ size: "lg" })}>
              <House aria-hidden="true" data-icon="inline-start" />
              Kembali ke Beranda
            </Link>
            <Link
              href="/bantuan"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Pusat Bantuan
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
