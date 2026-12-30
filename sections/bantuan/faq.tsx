import Image from "next/image"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { supportQuestions } from "@/lib/support"

export function SupportFaq() {
  return (
    <section
      aria-labelledby="pertanyaan"
      className="page-container grid items-center gap-8 md:grid-cols-2 lg:gap-16"
    >
      <div className="min-w-0">
        <h2
          id="pertanyaan"
          data-reveal
          className="mb-8 max-w-lg text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          Pertanyaan umum
        </h2>
        <Accordion
          defaultValue={supportQuestions.slice(0, 1).map(({ id }) => id)}
          className="border-t border-border/70"
        >
          {supportQuestions.map(({ id, question, answer }) => (
            <AccordionItem key={id} value={id} data-reveal>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <Image
        data-reveal
        src="/images/faq-support.webp"
        alt="Ilustrasi pertanyaan umum dan bantuan Familinet"
        width={560}
        height={380}
        className="mx-auto h-auto w-full max-w-[35rem]"
      />
    </section>
  )
}
