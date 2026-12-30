import Image from "next/image"

import { ScrollReveal } from "@/components/scroll-reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { whatsappUrl } from "@/lib/whatsapp"

const questions = [
  {
    id: "biaya-pemasangan",
    question: "Berapa biaya pemasangan?",
    answer:
      "Kirim alamat pemasangan dan paket pilihan lewat WhatsApp. Tim Familinet akan menginformasikan biaya yang berlaku sebelum Anda menyetujui jadwal pemasangan.",
  },
  {
    id: "pembayaran",
    question: "Bagaimana cara membayar tagihan bulanan?",
    answer:
      "Hubungi tim Familinet untuk mendapatkan informasi tagihan, tanggal jatuh tempo, dan metode pembayaran yang tersedia.",
  },
  {
    id: "bantuan-teknis",
    question: "Apa yang harus saya lakukan jika internet bermasalah?",
    answer:
      "Periksa apakah router menyala dan kabelnya terpasang. Jika gangguan berlanjut, kirim nama pelanggan, alamat pemasangan, dan waktu gangguan mulai terjadi lewat WhatsApp agar tim bisa membantu.",
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="page-container grid items-center gap-8 md:grid-cols-2 lg:gap-16"
    >
      <div className="min-w-0">
        <h2
          id="faq-heading"
          data-reveal
          data-reveal-visible
          className="mb-8 max-w-lg text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          Pertanyaan yang sering diajukan
        </h2>

        <Accordion
          defaultValue={questions.slice(0, 1).map(({ id }) => id)}
          className="border-t border-border/70"
        >
          {questions.map(({ id, question, answer }) => (
            <AccordionItem key={id} value={id} data-reveal data-reveal-visible>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                <p>{answer}</p>
                {id === "bantuan-teknis" && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-medium text-primary underline underline-offset-4"
                  >
                    Hubungi bantuan teknis via WhatsApp
                  </a>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <Image
        data-reveal
        src="/images/faq-support.webp"
        alt="Ilustrasi pusat bantuan Familinet"
        width={560}
        height={380}
        className="mx-auto h-auto w-full max-w-[35rem]"
      />
      <ScrollReveal scopeId="faq" />
    </section>
  )
}
