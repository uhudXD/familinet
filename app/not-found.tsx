import type { Metadata } from "next"

import { NotFoundHero } from "@/sections/not-found/hero"

export const metadata: Metadata = {
  title: "404 | Halaman Tidak Ditemukan | Familinet",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="page-content">
      <NotFoundHero />
    </main>
  )
}
