"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { Minus, Plus } from "lucide-react"

const Accordion = AccordionPrimitive.Root

function AccordionItem(props: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className="border-b border-border/70"
      {...props}
    />
  )
}

function AccordionTrigger({
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header render={<h3 />}>
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className="group/trigger flex min-h-16 w-full items-center justify-between gap-4 rounded-sm py-4 pe-2 text-start font-medium transition-colors outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-panel-open:text-primary sm:min-h-20 sm:text-lg"
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="relative grid size-6 shrink-0 place-items-center text-primary"
        >
          <Plus className="absolute size-5 group-data-panel-open/trigger:rotate-90 group-data-panel-open/trigger:opacity-0 motion-safe:transition-[rotate,opacity] motion-safe:duration-200" />
          <Minus className="absolute size-5 opacity-0 group-data-panel-open/trigger:opacity-100 motion-safe:transition-opacity motion-safe:duration-200" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden data-ending-style:h-0 data-starting-style:h-0 motion-safe:transition-[height] motion-safe:duration-200"
      {...props}
    >
      <div className="max-w-prose pe-10 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
