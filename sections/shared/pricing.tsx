"use client"

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Ticket,
  Wifi,
} from "lucide-react"
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { navigateToCurrentSection } from "@/components/section-link"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { planPrice, plans, voucherPlans } from "@/lib/plans"
import { resellerWhatsAppUrl } from "@/lib/reseller"
import { cn } from "@/lib/utils"
import { whatsappUrl } from "@/lib/whatsapp"
import Link from "next/link"

type PricingItem = {
  id: string
  name: string
  description: string
  resellerDescription?: string
  price: number
  label?: string
  featured?: boolean
  features: readonly string[]
  contactUrl?: string
}

const homeItems: PricingItem[] = plans.map((plan) => ({
  ...plan,
  description: `Hingga ${plan.speed} Mbps`,
}))

const voucherItems: PricingItem[] = voucherPlans.map((voucher) => {
  const url = new URL(whatsappUrl)
  url.searchParams.set(
    "text",
    `Halo Familinet, saya ingin memesan Voucher Wi-Fi ${voucher.duration} seharga ${planPrice.format(voucher.price)} dengan masa berlaku ${voucher.expiry}. Terima kasih.`
  )

  return {
    ...voucher,
    name: `Voucher ${voucher.duration}`,
    description: `Akses Wi-Fi selama ${voucher.duration.toLowerCase()}`,
    features: [`Masa berlaku: ${voucher.expiry}`],
    contactUrl: url.href,
  }
})

function centeredIndex(track: HTMLUListElement) {
  const viewport = track.getBoundingClientRect()
  const center = viewport.left + viewport.width / 2
  let nearest = 0
  let shortest = Infinity

  Array.from(track.children).forEach((slide, index) => {
    const bounds = slide.getBoundingClientRect()
    const distance = Math.abs(bounds.left + bounds.width / 2 - center)
    if (distance < shortest) {
      shortest = distance
      nearest = index
    }
  })

  return nearest
}

function centerSlide(
  track: HTMLUListElement,
  index: number,
  behavior: ScrollBehavior
) {
  const slide = track.children[index]
  if (!slide) return

  const viewport = track.getBoundingClientRect()
  const bounds = slide.getBoundingClientRect()
  track.scrollTo({
    left:
      track.scrollLeft +
      bounds.left +
      bounds.width / 2 -
      viewport.left -
      viewport.width / 2,
    behavior,
  })
}

export function Pricing({
  orderSectionId = "cara-berlangganan",
  variant = "home",
  showResellerLink = true,
  showSpeedNote = false,
  resellerMode = false,
}: {
  orderSectionId?: string
  variant?: "home" | "voucher"
  showResellerLink?: boolean
  showSpeedNote?: boolean
  resellerMode?: boolean
}) {
  const isVoucher = variant === "voucher"
  const items = isVoucher ? voucherItems : homeItems
  const sectionId = isVoucher
    ? resellerMode
      ? "reseller-voucher-pilihan"
      : "voucher"
    : "paket"
  const headingId = resellerMode
    ? "reseller-voucher-heading"
    : isVoucher
      ? "voucher-heading"
      : "pricing-heading"
  const itemLabel = isVoucher ? "Voucher" : "Paket"
  const ItemIcon = isVoucher ? Ticket : Wifi
  const OrderIcon = isVoucher ? ArrowUpRight : ArrowRight
  const featuredIndex = items.findIndex((item) => item.featured)
  const initialIndex =
    featuredIndex < 0 ? Math.floor(items.length / 2) : featuredIndex
  const trackRef = useRef<HTMLUListElement>(null)
  const dragRef = useRef<{ pointer: number; x: number; left: number } | null>(
    null
  )
  const [activeIndex, setActiveIndex] = useState(initialIndex)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    if (CSS.supports("scroll-initial-target", "nearest")) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        if (track.scrollLeft === 0) {
          centerSlide(track, initialIndex, "instant")
        }
        observer.disconnect()
      },
      { rootMargin: "160px" }
    )
    observer.observe(track)
    return () => observer.disconnect()
  }, [initialIndex])

  function syncScroll(track: HTMLUListElement) {
    setActiveIndex(centeredIndex(track))
  }

  function goTo(index: number) {
    const track = trackRef.current
    if (!track) return
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    centerSlide(track, index, reducedMotion ? "instant" : "smooth")
  }

  function moveBy(direction: number) {
    const track = trackRef.current
    if (!track) return
    const index = centeredIndex(track) + direction
    if (index < 0 || index >= items.length) return
    goTo(index)
  }

  function openOrder(event: MouseEvent<HTMLUListElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    )
      return

    const link = event.target.closest<HTMLAnchorElement>("a[data-order-link]")
    if (!link) return

    const destination = new URL(link.href)
    if (navigateToCurrentSection(destination)) event.preventDefault()
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0)
      return
    if (event.target instanceof Element && event.target.closest("a, button"))
      return

    const track = event.currentTarget
    dragRef.current = {
      pointer: event.pointerId,
      x: event.clientX,
      left: track.scrollLeft,
    }
    track.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointer !== event.pointerId) return
    const travel = event.clientX - drag.x
    const track = event.currentTarget
    if (Math.abs(travel) < 4 && !track.dataset.dragging) return

    track.dataset.dragging = "true"
    track.scrollLeft = drag.left - travel
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    if (dragRef.current?.pointer !== event.pointerId) return
    dragRef.current = null
    const track = event.currentTarget
    if (!track.dataset.dragging) return

    const index = centeredIndex(track)
    delete track.dataset.dragging
    goTo(index)
  }

  if (!items.length) return null

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className="page-container scroll-mt-16 md:scroll-mt-24"
    >
      <div data-reveal className="mx-auto max-w-xl space-y-3 text-center">
        <h2
          id={headingId}
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          {resellerMode
            ? "Pilihan Voucher WiFi"
            : isVoucher
              ? "Voucher Hotspot"
              : "Paket WiFi rumah"}
        </h2>
        <p className="text-muted-foreground">
          {resellerMode
            ? "Harga terjangkau, durasi sesuai kebutuhan. Hadirkan pilihan voucher internet dari beberapa jam hingga satu bulan."
            : isVoucher
              ? "Butuh akses Wi-Fi sesuai durasi? Pilih voucher, lalu tanyakan cakupan hotspot dan cara aktivasi kepada tim Familinet."
              : "Bandingkan kecepatan, harga bulanan, dan rekomendasi jumlah perangkat untuk memilih paket yang pas."}
        </p>
      </div>

      {!isVoucher && showSpeedNote && (
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Kecepatan aktual dapat dipengaruhi perangkat, posisi router, dan kondisi jaringan.
        </p>
      )}

      <div className="@container mt-8">
        <ul
          ref={trackRef}
          data-reveal-track
          aria-label={
            isVoucher ? "Daftar voucher Wi-Fi" : "Daftar paket internet"
          }
          tabIndex={0}
          className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain px-[calc((100cqw-var(--slide-width))/2)] py-5 outline-offset-2 [--slide-width:85cqw] data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none data-[dragging=true]:select-none md:[--slide-width:30cqw] [&::-webkit-scrollbar]:hidden"
          onScroll={(event) => syncScroll(event.currentTarget)}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClick={isVoucher ? undefined : openOrder}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
            event.preventDefault()
            moveBy(event.key === "ArrowLeft" ? -1 : 1)
          }}
        >
          {items.map((plan, index) => {
            const isActive = index === activeIndex
            const orderHref =
              plan.contactUrl ??
              `?paket=${encodeURIComponent(plan.id)}#${orderSectionId}`
            const orderLabel = isVoucher ? "Tanya Voucher" : "Pesan"

            return (
              <li
                key={plan.id}
                className={cn(
                  "flex w-(--slide-width) shrink-0 snap-center flex-col",
                  index === initialIndex &&
                    "[scroll-initial-target:nearest]"
                )}
              >
                <Card
                  data-reveal-card
                  data-active={isActive}
                  className="flex grow scale-95 flex-col gap-5 bg-pricing-card bg-gradient-card-light p-5 data-[active=true]:scale-100 data-[active=true]:border-primary/25 data-[active=true]:bg-pricing-card-active data-[active=true]:shadow-md motion-safe:transition-[scale,background-color,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-in-out sm:p-7 md:scale-90"
                >
                  <div className="flex items-center justify-between gap-2">
                    <ItemIcon
                      aria-hidden="true"
                      className="size-8 text-primary"
                    />
                    {plan.label && (
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {plan.label}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-semibold">
                      {resellerMode
                        ? plan.name.replace(/^Voucher /, "")
                        : plan.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {resellerMode
                        ? plan.resellerDescription ?? plan.description
                        : plan.description}
                    </p>
                  </div>
                  <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {planPrice.format(plan.price)}
                    <span className="text-sm font-normal text-muted-foreground">
                      {" "}
                      / {isVoucher ? "voucher" : "bulan"}
                    </span>
                  </p>
                  <ul className="grow space-y-2 border-t pt-4 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {!resellerMode && (
                    <a
                      data-order-link={isVoucher ? undefined : ""}
                      className={buttonVariants()}
                      aria-label={
                        isVoucher
                          ? `Tanya ${plan.name} lewat WhatsApp`
                          : `Pesan ${plan.name}`
                      }
                      href={orderHref}
                      target={isVoucher ? "_blank" : undefined}
                      rel={isVoucher ? "noopener noreferrer" : undefined}
                    >
                      {orderLabel} <OrderIcon aria-hidden="true" />
                    </a>
                  )}
                </Card>
              </li>
            )
          })}
        </ul>
      </div>

      <div
        data-reveal
        className="mt-5 flex items-center justify-center gap-4"
      >
        <button
          type="button"
          className={buttonVariants({ variant: "outline", size: "icon" })}
          aria-label={`${itemLabel} sebelumnya`}
          disabled={activeIndex === 0}
          onClick={() => moveBy(-1)}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <span
          aria-live="polite"
          className="min-w-12 text-center text-sm text-muted-foreground tabular-nums"
        >
          {activeIndex + 1} / {items.length}
        </span>
        <button
          type="button"
          className={buttonVariants({ variant: "outline", size: "icon" })}
          aria-label={`${itemLabel} berikutnya`}
          disabled={activeIndex === items.length - 1}
          onClick={() => moveBy(1)}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      {isVoucher && showResellerLink && (
        <p data-reveal className="mt-5 text-center text-sm text-muted-foreground">
          Punya warung, konter, atau kos?{" "}
          <Link
            href="/reseller-voucher-wifi"
            prefetch={false}
            className="font-medium text-primary underline underline-offset-4"
          >
            Jadi reseller voucher WiFi
          </Link>
          .
        </p>
      )}
      {resellerMode && (
        <div data-reveal className="mx-auto mt-6 max-w-xl space-y-3 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Ingin mengetahui harga khusus reseller? Hubungi tim Familinet untuk
            informasi skema kemitraan.
          </p>
          <a
            href={resellerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            Tanya Harga Reseller <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      )}
      <ScrollReveal scopeId={sectionId} />
    </section>
  )
}
