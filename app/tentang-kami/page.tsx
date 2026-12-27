import { ScrollReveal } from "@/components/scroll-reveal"
import { pageMetadata } from "@/lib/site"
import { ClosingCta } from "@/sections/shared/closing-cta"
import { AboutHero } from "@/sections/tentang-kami/hero"
import { Partnership } from "@/sections/tentang-kami/partnership"
import { AboutSidebar } from "@/sections/tentang-kami/sidebar"
import { CompanyStory } from "@/sections/tentang-kami/story"
import { VisionMission } from "@/sections/tentang-kami/vision-mission"

export const metadata = pageMetadata("/tentang-kami")

export default function Page() {
  return (
    <main className="page-content">
      <AboutHero />
      <div
        id="tentang-content"
        className="page-container page-stack items-start lg:grid-cols-[minmax(15rem,18rem)_minmax(0,1fr)]"
      >
        <div className="page-stack min-w-0 lg:col-start-2 lg:row-start-1">
          <CompanyStory />
          <VisionMission />
          <Partnership />
        </div>
        <AboutSidebar />
        <ScrollReveal scopeId="tentang-content" />
      </div>
      <ClosingCta showPlans />
    </main>
  )
}
