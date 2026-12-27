import { pageMetadata } from "@/lib/site"
import { PackageHero } from "@/sections/paket/hero"
import { PackageTabs } from "@/sections/paket/package-tabs"

export const metadata = pageMetadata("/paket")

export default function Page() {
  return (
    <main className="page-content">
      <PackageHero />
      <PackageTabs />
    </main>
  )
}
