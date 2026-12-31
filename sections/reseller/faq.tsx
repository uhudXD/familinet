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
    question: "Apakah harus memiliki jaringan WiFi sendiri?",
    answer:
      "Kebutuhan jaringan dan perangkat disesuaikan dengan cakupan hotspot di lokasi usaha Anda.",
  },
  {
    id: "modal",
    question: "Berapa modal untuk menjadi reseller?",
    answer:
      "Informasi modal awal dan skema pembayaran dapat dikonsultasikan langsung dengan tim Familinet.",
  },
  {
    id: "margin",
    question: "Berapa margin yang bisa saya dapatkan?",
    answer:
      "Margin reseller akan dijelaskan oleh tim Familinet sebelum kerja sama dimulai.",
  },
  {
    id: "voucher-tidak-laku",
    question: "Bagaimana jika voucher belum terjual?",
    answer:
      "Ketentuan voucher yang belum terjual dapat dikonsultasikan sesuai skema kemitraan yang berlaku.",
  },
  {
    id: "bantuan-pembeli",
    question: "Bagaimana jika pelanggan mengalami kendala koneksi?",
    answer:
      "Informasi mengenai bantuan teknis dan prosedur penanganan kendala akan dijelaskan oleh tim Familinet.",
  },
  {
    id: "cakupan-hotspot",
    question: "Bagaimana cara mengetahui cakupan hotspot?",
    answer:
      "Hubungi kami melalui WhatsApp dengan menyertakan lokasi usaha Anda untuk pengecekan cakupan.",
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
          Masih Penasaran?
        </h2>
        <p className="text-muted-foreground sm:text-lg">
          Kenali program reseller Familinet lebih dekat sebelum memulai.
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
