import { pageMetadata } from "@/lib/site"
import { ResellerBenefits } from "@/sections/reseller/benefits"
import { ResellerClosingCta } from "@/sections/reseller/closing-cta"
import { ResellerDetails } from "@/sections/reseller/details"
import { ResellerFaq } from "@/sections/reseller/faq"
import { ResellerHero } from "@/sections/reseller/hero"
import { ResellerHowToJoin } from "@/sections/reseller/how-to-join"
import { ResellerRequirements } from "@/sections/reseller/requirements"
import { Pricing } from "@/sections/shared/pricing"

export const metadata = pageMetadata("/reseller-voucher-wifi")

export default function Page() {
  return (
    <main className="page-content">
      <ResellerHero />
      <ResellerBenefits />
      <Pricing variant="voucher" showResellerLink={false} resellerMode />
      <ResellerDetails />
      <ResellerRequirements />
      <ResellerHowToJoin />
      <ResellerFaq />
      <ResellerClosingCta />
    </main>
  )
}
