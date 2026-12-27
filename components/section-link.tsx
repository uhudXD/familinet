"use client"

import Link from "next/link"
import type { ComponentProps } from "react"

type SectionLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate" | "scroll"
> & { href: string }

export function scrollToSection(section: HTMLElement) {
  if (
    section.dispatchEvent(new Event("sectionnavigate", { cancelable: true }))
  ) {
    section.scrollIntoView({ block: "start" })
  }
}

export function navigateToCurrentSection(destination: URL) {
  if (destination.pathname !== window.location.pathname) return false

  const section = document.getElementById(destination.hash.slice(1))
  if (!section) return false

  if (destination.href !== window.location.href) {
    window.history.pushState(null, "", destination.href)
  }
  scrollToSection(section)
  return true
}

export function SectionLink({ href, ...props }: SectionLinkProps) {
  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      scroll={false}
      onNavigate={(event) => {
        const destination = new URL(href, window.location.href)
        if (navigateToCurrentSection(destination)) event.preventDefault()
      }}
    />
  )
}
