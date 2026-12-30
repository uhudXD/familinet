import { ScrollReveal } from "@/components/scroll-reveal"
import { pageMetadata } from "@/lib/site"
import { SupportFaq } from "@/sections/bantuan/faq"
import { SupportHero } from "@/sections/bantuan/hero"
import { Contacts } from "@/sections/bantuan/contacts"

export const metadata = pageMetadata("/bantuan")

export default function BantuanPage() {
  return (
    <main id="bantuan-content" className="page-content">
      <SupportHero />
      <Contacts />
      <SupportFaq />
      <ScrollReveal scopeId="bantuan-content" />
    </main>
  )
}
