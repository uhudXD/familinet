"use client"

import { ArrowUpRight, ChevronDown } from "lucide-react"
import { useEffect, useId, useRef, type FormEvent } from "react"

import { scrollToSection } from "@/components/section-link"
import { buttonVariants } from "@/components/ui/button"
import { plans } from "@/lib/plans"
import { whatsappUrl } from "@/lib/whatsapp"

const fieldClassName =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"

export function SubscriptionForm() {
  const id = useId()
  const selectRef = useRef<HTMLSelectElement>(null)
  const addressRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const select = selectRef.current
    const address = addressRef.current
    const section = select?.closest("section")
    if (!select || !address || !section) return
    let cancelFocus: (() => void) | undefined

    function selectPlanFromUrl() {
      if (!select) return
      const requestedId = new URLSearchParams(window.location.search).get(
        "paket"
      )
      select.value = plans.find((plan) => plan.id === requestedId)?.id ?? ""
    }

    function handleSectionNavigation(event: Event) {
      selectPlanFromUrl()
      if (!select?.value || !address || !section) return

      event.preventDefault()
      cancelFocus?.()
      let timer: number | undefined
      let centeredAddress = false

      function stopWaiting() {
        window.clearTimeout(timer)
        document.removeEventListener("scroll", waitForScroll)
        document.removeEventListener("scrollend", focusAddress)
      }

      function focusAddress() {
        if (!address) return

        const bounds = address.getBoundingClientRect()
        if (
          !centeredAddress &&
          (bounds.top < 0 || bounds.bottom > window.innerHeight)
        ) {
          centeredAddress = true
          address.scrollIntoView({ block: "center" })
          waitForScroll()
          return
        }

        stopWaiting()
        address.focus({ preventScroll: true })
      }

      function waitForScroll() {
        window.clearTimeout(timer)
        timer = window.setTimeout(focusAddress, 160)
      }

      cancelFocus = stopWaiting
      document.addEventListener("scroll", waitForScroll, { passive: true })
      document.addEventListener("scrollend", focusAddress)

      const sectionOffset =
        Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0
      const addressBottom = address.getBoundingClientRect().bottom
      const sectionTop = section.getBoundingClientRect().top
      if (
        addressBottom - sectionTop + sectionOffset >
        window.innerHeight - 24
      ) {
        address.scrollIntoView({ block: "center" })
      } else {
        section.scrollIntoView({ block: "start" })
      }
      waitForScroll()
    }

    const navigation = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined
    const isRestoringHistory = navigation?.type === "back_forward"

    if (!isRestoringHistory || !select.value) selectPlanFromUrl()
    section.addEventListener("sectionnavigate", handleSectionNavigation)
    window.addEventListener("popstate", selectPlanFromUrl)
    const frame =
      !isRestoringHistory &&
      section.id &&
      window.location.hash === `#${section.id}`
        ? requestAnimationFrame(() => scrollToSection(section))
        : undefined
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      cancelFocus?.()
      section.removeEventListener("sectionnavigate", handleSectionNavigation)
      window.removeEventListener("popstate", selectPlanFromUrl)
    }
  }, [])

  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const fields = new FormData(event.currentTarget)
    const plan = plans.find(({ id }) => id === fields.get("plan"))
    const address = String(fields.get("address") ?? "").trim()
    if (!plan || !address) return

    const message = [
      "Halo Familinet, saya ingin mengecek ketersediaan WiFi rumah.",
      "",
      `Paket: ${plan.name} (hingga ${plan.speed} Mbps)`,
      `Alamat pemasangan: ${address}`,
      "",
      "Apakah layanan tersedia di alamat tersebut? Terima kasih.",
    ].join("\n")
    const url = new URL(whatsappUrl)
    url.searchParams.set("text", message)
    window.open(url.href, "_blank", "noopener,noreferrer")
  }

  if (!plans.length) return null

  return (
    <form
      id="chat-whatsapp"
      onSubmit={openWhatsApp}
      className="grid w-full scroll-mt-20 gap-4 md:scroll-mt-28"
    >
      <div className="grid gap-2">
        <label htmlFor={`${id}-plan`} className="text-sm font-medium">
          Paket WiFi
        </label>
        <div className="relative">
          <select
            ref={selectRef}
            id={`${id}-plan`}
            name="plan"
            required
            defaultValue=""
            className={`${fieldClassName} appearance-none pe-9 invalid:text-muted-foreground`}
          >
            <option value="" disabled>
              Pilih paket
            </option>
            {plans.map(({ id, name, speed }) => (
              <option key={id} value={id}>
                {name} · {speed} Mbps
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${id}-address`} className="text-sm font-medium">
          Alamat pemasangan
        </label>
        <input
          ref={addressRef}
          id={`${id}-address`}
          name="address"
          type="text"
          autoComplete="street-address"
          placeholder="Nama jalan, nomor rumah, dan kelurahan"
          required
          pattern={".*\\S.*"}
          className={fieldClassName}
        />
      </div>

      <button
        type="submit"
        className={buttonVariants({ className: "justify-self-start" })}
      >
        Cek Ketersediaan via WhatsApp <ArrowUpRight aria-hidden="true" />
      </button>
    </form>
  )
}
