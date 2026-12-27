"use client"

import { ArrowRight, ArrowUpRight } from "lucide-react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { SheetMenuIcon } from "@/components/ui/sheet-menu-icon"
import { cn } from "@/lib/utils"
import { whatsappUrl } from "@/lib/whatsapp"

const Sheet = dynamic(
  () => import("@/components/ui/sheet").then((module) => module.DeferredSheet),
  { ssr: false }
)

const links = [
  { href: "/", label: "Beranda" },
  { href: "/paket", label: "Paket" },
  { href: "/tentang-kami", label: "Tentang Kami" },
]

const helpLink = { href: "/bantuan", label: "Bantuan" }

function NavigationLinks({
  items,
  onNavigate,
  staggerOffset = 0,
}: {
  items: typeof links
  onNavigate?: () => void
  staggerOffset?: number
}) {
  const pathname = usePathname()

  return items.map(({ href, label }, index) => (
    <Link
      key={href}
      href={href}
      prefetch={false}
      aria-current={pathname === href ? "page" : undefined}
      onNavigate={onNavigate}
      onClick={pathname === href ? onNavigate : undefined}
      className={cn(
        buttonVariants({ variant: pathname === href ? "link" : "ghost" }),
        "hover:no-underline",
        onNavigate &&
          "h-12 w-full justify-between px-4 text-base aria-[current=page]:bg-primary/10 motion-safe:transition-[opacity,translate,background-color,color] motion-safe:duration-300 motion-safe:ease-out motion-safe:group-data-starting-style/sheet:translate-y-2 motion-safe:group-data-starting-style/sheet:opacity-0"
      )}
      style={
        onNavigate
          ? { transitionDelay: `${(staggerOffset + index) * 55}ms` }
          : undefined
      }
    >
      {label}
      {onNavigate && <ArrowRight aria-hidden="true" />}
    </Link>
  ))
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuRequested, setMenuRequested] = useState(false)
  const menuTrigger = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    function syncScroll() {
      setScrolled(window.scrollY > 0)
    }

    const desktop = window.matchMedia("(min-width: 48rem)")
    function closeOnDesktop() {
      if (desktop.matches) setMenuOpen(false)
    }

    syncScroll()
    window.addEventListener("scroll", syncScroll, { passive: true })
    desktop.addEventListener("change", closeOnDesktop)

    return () => {
      window.removeEventListener("scroll", syncScroll)
      desktop.removeEventListener("change", closeOnDesktop)
    }
  }, [])

  return (
    <header className="pointer-events-none sticky top-0 z-40 flow-root h-16 md:h-24">
      <div
        data-scrolled={scrolled}
        className="pointer-events-auto h-full border-b border-transparent transition-[height,margin,background-color,border-color,border-radius,backdrop-filter,box-shadow] duration-300 ease-in-out data-[scrolled=true]:border-border/60 data-[scrolled=true]:bg-background/70 data-[scrolled=true]:backdrop-blur-xl motion-reduce:transition-none max-md:data-[scrolled=true]:mx-2 max-md:data-[scrolled=true]:mt-1.5 max-md:data-[scrolled=true]:h-13 max-md:data-[scrolled=true]:rounded-2xl max-md:data-[scrolled=true]:border max-md:data-[scrolled=true]:shadow-sm md:data-[scrolled=true]:h-20"
      >
        <div className="page-container flex h-full items-center gap-3 md:gap-6 lg:gap-10">
          <Link href="/" prefetch={false} className="shrink-0">
            <Image
              src="/logo/familinet-underline.svg"
              alt="Familinet — Beranda"
              width={695}
              height={280}
              loading="eager"
              className="h-9 w-auto md:h-12"
            />
          </Link>
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 md:flex lg:gap-2"
          >
            <NavigationLinks items={[...links, helpLink]} />
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-2 md:gap-3">
            <a
              className={buttonVariants({
                size: "lg",
                className: "max-md:h-9 max-md:px-3",
              })}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tanya Paket
              <ArrowUpRight aria-hidden="true" className="md:hidden" />
            </a>
            <button
              ref={menuTrigger}
              type="button"
              className={buttonVariants({
                variant: "outline",
                size: "icon",
                className: "md:hidden",
              })}
              aria-label="Buka menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuRequested(true)
                setMenuOpen(true)
              }}
            >
              <SheetMenuIcon />
            </button>
            {menuRequested && (
              <Sheet
                open={menuOpen}
                onOpenChange={setMenuOpen}
                scrolled={scrolled}
                finalFocus={menuTrigger}
              >
                <nav
                  aria-label="Navigasi mobile"
                  className="grid gap-1 border-t pt-4"
                >
                  <NavigationLinks items={links} onNavigate={closeMenu} />
                </nav>
                <div className="mt-auto grid gap-2 border-t pt-4">
                  <nav aria-label="Bantuan">
                    <NavigationLinks
                      items={[helpLink]}
                      onNavigate={closeMenu}
                      staggerOffset={links.length}
                    />
                  </nav>
                  <a
                    className={buttonVariants({
                      size: "lg",
                      className: "w-full justify-between",
                    })}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    Tanya Paket
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
