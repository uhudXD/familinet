import { ScrollReveal } from "@/components/scroll-reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const questions = [
  {
    id: "wifi-sendiri",
    question: "Harus punya WiFi sendiri?",
    answer:
      "Kebutuhan koneksi dan alat bergantung pada cakupan hotspot di lokasi. Tim Familinet akan menjelaskan kebutuhan pemasangan setelah lokasi diperiksa.",
  },
  {
    id: "pembayaran",
    question: "Bagaimana pembayaran voucher reseller?",
    answer:
      "Sistem pembayaran dan pembelian voucher dibicarakan langsung dengan tim Familinet sebelum kerja sama dimulai.",
  },
  {
    id: "voucher-tidak-laku",
    question: "Bagaimana kalau voucher tidak laku?",
    answer:
      "Aturan penukaran atau pengembalian voucher perlu dikonfirmasi kepada tim Familinet sebelum mengambil voucher.",
  },
  {
    id: "bantuan-pembeli",
    question: "Ke mana pembeli menghubungi jika sulit tersambung?",
    answer:
      "Hubungi tim Familinet melalui WhatsApp. Nomor dan jam layanan bantuan dapat dikonfirmasi saat mendaftar.",
  },
]

export function ResellerFaq() {
  return (
    <section
      id="faq-reseller"
      aria-labelledby="reseller-faq-heading"
      className="page-container grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start lg:gap-16"
    >
      <div data-reveal className="space-y-3">
        <h2
          id="reseller-faq-heading"
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          Sering ditanya
        </h2>
        <p className="text-muted-foreground sm:text-lg">
          Detail kerja sama bisa berbeda sesuai kondisi lokasi. Tanyakan dulu
          sebelum mulai.
        </p>
      </div>
      <Accordion
        defaultValue={[questions[0].id]}
        className="border-t border-border/70"
      >
        {questions.map(({ id, question, answer }) => (
          <AccordionItem key={id} value={id} data-reveal>
            <AccordionTrigger>{question}</AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <ScrollReveal scopeId="faq-reseller" />
    </section>
  )
}
