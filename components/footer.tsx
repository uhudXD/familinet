import { ArrowUp, ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { PoweredBy } from "@/components/powered-by"
import { SectionLink } from "@/components/section-link"
import { buttonVariants } from "@/components/ui/button"
import { whatsappUrl } from "@/lib/whatsapp"

const links = [
  { href: "/paket", label: "Paket" },
  { href: "/area-layanan", label: "Area Layanan" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/reseller-voucher-wifi", label: "Jadi Reseller" },
  { href: "/bantuan", label: "Bantuan" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="page-container">
        <div className="grid gap-8 py-(--page-section-gap) sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-3">
            <PoweredBy logoClassName="h-12 sm:h-14" />
          </div>

          <nav aria-label="Navigasi footer" className="space-y-3">
            <p className="text-sm font-medium">Jelajahi</p>
            <ul className="grid gap-2">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className="text-sm transition-colors hover:text-background"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <p className="text-sm font-medium">Hubungi Familinet</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary" })}
            >
              Chat WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 border-t border-background/20 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-background/75">
            &copy; {new Date().getFullYear()} Familinet.
          </p>
          <SectionLink
            href="#top"
            className="inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-medium text-background/75 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
          >
            Kembali ke atas <ArrowUp aria-hidden="true" className="size-4" />
          </SectionLink>
        </div>
      </div>
    </footer>
  )
}
