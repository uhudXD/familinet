"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { whatsappUrl } from "@/lib/whatsapp"

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false)
  const dismissed = useRef(false)

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(
      "main > header, main > section"
    )
    function showAfterHero() {
      if (!hero || hero.getBoundingClientRect().bottom > 0) return
      if (!dismissed.current) setOpen(true)
      window.removeEventListener("scroll", showAfterHero)
    }
    function dismissOnClick() {
      dismissed.current = true
      setOpen(false)
    }

    window.addEventListener("scroll", showAfterHero, { passive: true })
    document.addEventListener("click", dismissOnClick)
    showAfterHero()
    return () => {
      window.removeEventListener("scroll", showAfterHero)
      document.removeEventListener("click", dismissOnClick)
    }
  }, [])

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen && !dismissed.current) setOpen(true)
  }

  return (
    <TooltipProvider>
      <Tooltip open={open} onOpenChange={handleOpenChange}>
        <TooltipTrigger
          render={
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hubungi Familinet melalui WhatsApp"
              className="group fixed end-2 bottom-[calc(env(safe-area-inset-bottom)+0.5rem)] z-40 block size-[4.75rem] transition-transform duration-300 hover:-translate-y-1 focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:end-4 sm:bottom-4 sm:size-24"
            />
          }
        >
          <Image
            src="/images/familinet-mascot-wave.webp"
            alt=""
            width={320}
            height={320}
            className="size-full object-contain drop-shadow-[0_5px_9px_color-mix(in_oklab,var(--foreground)_22%,transparent)]"
          />
        </TooltipTrigger>
        <TooltipContent
          side="top"
          align="center"
          sideOffset={12}
          arrowClassName="border-primary bg-primary"
          className="border-primary bg-primary font-medium text-primary-foreground"
        >
          Halo! Ada yang ingin ditanyakan? Kami siap membantu.
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
