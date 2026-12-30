import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { ScrollReveal } from "@/components/scroll-reveal"
import { buttonVariants } from "@/components/ui/button"
import { whatsappUrl } from "@/lib/whatsapp"

export function ClosingCta({ showPlans = false }: { showPlans?: boolean }) {
  return (
    <section
      id="mulai-berlangganan"
      aria-labelledby="closing-heading"
      className="page-container"
    >
      <div className="grid items-center gap-6 rounded-3xl border border-primary bg-primary p-6 text-primary-foreground sm:p-10 md:grid-cols-2 lg:gap-12 lg:p-14">
        <div data-reveal className="max-w-xl space-y-3">
          <h2
            id="closing-heading"
            className="text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            Siap pasang internet di rumah?
          </h2>
          <p className="leading-relaxed sm:text-lg">
            Hubungi tim Familinet lewat WhatsApp untuk menanyakan pilihan paket
            dan ketersediaan pemasangan di alamat Anda.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              {showPlans ? "Hubungi Langsung" : "Mulai Berlangganan"}
              <ArrowUpRight aria-hidden="true" />
            </a>
            {showPlans && (
              <Link
                href="/paket"
                prefetch={false}
                className={buttonVariants({
                  variant: "ghost",
                  size: "lg",
                  className:
                    "border-primary-foreground/50 hover:bg-primary-foreground/10 hover:text-primary-foreground",
                })}
              >
                Lihat Paket <ArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
        <Image
          data-reveal
          src="/images/cta-wifi-home.webp"
          alt="Ilustrasi router Wi-Fi untuk pemasangan internet rumah"
          width={480}
          height={300}
          className="mx-auto h-auto w-full max-w-sm md:max-w-md"
        />
      </div>
      <ScrollReveal scopeId="mulai-berlangganan" />
    </section>
  )
}
