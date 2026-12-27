"use client"

import { useEffect } from "react"

const revealSelector = "[data-reveal], [data-reveal-track]"
const cardSelector = "[data-reveal-card]"
const animatedSelector = `[data-reveal], ${cardSelector}`

function getItems(target: HTMLElement) {
  return target.hasAttribute("data-reveal-track")
    ? Array.from(target.querySelectorAll<HTMLElement>(cardSelector))
    : [target]
}

function getVisibleItems(target: HTMLElement, items: HTMLElement[]) {
  if (!target.hasAttribute("data-reveal-track")) return items

  const { left, right } = target.getBoundingClientRect()
  return items.filter((card) => {
    const { left: cardLeft, right: cardRight } = card.getBoundingClientRect()
    return Math.min(right, cardRight) - Math.max(left, cardLeft) > 16
  })
}

export function ScrollReveal({ scopeId }: { scopeId: string }) {
  useEffect(() => {
    const section = document.getElementById(scopeId)
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!section || preference.matches || !("IntersectionObserver" in window))
      return

    const targets = Array.from(
      section.querySelectorAll<HTMLElement>(revealSelector)
    )
    const pending = new Set<HTMLElement>()
    const visibleTracks = new Set<HTMLElement>()
    const animations = new Map<
      HTMLElement,
      ReturnType<typeof import("motion/mini").animate>
    >()
    let motion: Promise<typeof import("motion/mini") | null> | undefined
    let animate: typeof import("motion/mini").animate | undefined
    let stopped = false

    function show(element: HTMLElement) {
      element.removeAttribute("data-reveal-pending")
      pending.delete(element)
    }

    function prepare(target: HTMLElement) {
      for (const item of getItems(target)) {
        const animation = animations.get(item)
        if (animation) {
          animation.cancel()
          animations.delete(item)
          item.style.removeProperty("opacity")
          item.style.removeProperty("transform")
        }
        if (item.contains(document.activeElement)) continue

        item.setAttribute("data-reveal-pending", "")
        pending.add(item)
      }
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        const visible: HTMLElement[] = []

        for (const entry of entries) {
          const target = entry.target as HTMLElement
          if (target.hasAttribute("data-reveal-track")) {
            if (!entry.isIntersecting) {
              if (visibleTracks.delete(target)) prepare(target)
              continue
            }
            if (visibleTracks.has(target)) continue
            visibleTracks.add(target)
          } else {
            if (!entry.isIntersecting) continue
            revealObserver.unobserve(target)
          }
          visible.push(target)
        }

        if (!visible.length) return
        visible.sort(
          (first, second) => targets.indexOf(first) - targets.indexOf(second)
        )

        const items = visible.flatMap(getItems)
        const entering = visible
          .flatMap((target) => getVisibleItems(target, getItems(target)))
          .filter((item) => pending.has(item))

        try {
          entering.forEach((element, index) => {
            if (
              !animate ||
              preference.matches ||
              element.contains(document.activeElement)
            )
              return
            animations.set(
              element,
              animate(
                element,
                {
                  ...(element.hasAttribute("data-reveal-visible")
                    ? {}
                    : { opacity: [0, 1] }),
                  transform: ["translateY(32px)", "translateY(0px)"],
                },
                {
                  delay: index * 0.18,
                  duration: 1.05,
                  ease: [0.3, 0.65, 0.35, 1],
                }
              )
            )
          })
        } finally {
          items.forEach(show)
        }
      },
      { threshold: 0 }
    )

    const prepareObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          prepareObserver.unobserve(entry.target)

          const target = entry.target as HTMLElement
          const repeats = target.hasAttribute("data-reveal-track")
          if (!repeats && entry.boundingClientRect.top < window.innerHeight)
            continue

          motion ??= import("motion/mini").catch(() => null)
          void motion.then((library) => {
            if (!library || stopped || preference.matches) return

            const bounds = target.getBoundingClientRect()
            const offscreen =
              bounds.top >= window.innerHeight || bounds.bottom <= 0
            animate = library.animate
            if (offscreen) prepare(target)
            if (offscreen || repeats) revealObserver.observe(target)
          })
        }
      },
      { rootMargin: "0px 0px 180px" }
    )

    function revealFocusedItem(event: FocusEvent) {
      const item =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(animatedSelector)
          : null
      if (!item) return
      animations.get(item)?.cancel()
      show(item)
    }

    function stop() {
      stopped = true
      prepareObserver.disconnect()
      revealObserver.disconnect()
      for (const animation of animations.values()) animation.cancel()
      animations.clear()
      pending.forEach(show)
    }

    for (const target of targets) prepareObserver.observe(target)
    section.addEventListener("focusin", revealFocusedItem)
    preference.addEventListener("change", stop)

    return () => {
      section.removeEventListener("focusin", revealFocusedItem)
      preference.removeEventListener("change", stop)
      stop()
    }
  }, [scopeId])

  return null
}
