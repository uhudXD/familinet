"use client"

import { Dialog } from "@base-ui/react/dialog"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { SheetMenuIcon } from "@/components/ui/sheet-menu-icon"

const Sheet = Dialog.Root
const SheetTitle = Dialog.Title

function SheetContent({
  children,
  scrolled = false,
  finalFocus,
}: {
  children: ReactNode
  scrolled?: boolean
  finalFocus?: Dialog.Popup.Props["finalFocus"]
}) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none md:hidden" />
      <Dialog.Popup
        finalFocus={finalFocus}
        data-scrolled={scrolled}
        className="group/sheet fixed inset-y-2 end-2 z-50 flex w-[calc(100%-1rem)] max-w-sm flex-col gap-5 overflow-y-auto overscroll-contain rounded-2xl border border-border/60 bg-background/95 px-5 pt-[4.5px] pb-5 shadow-xl backdrop-blur-xl transition-opacity duration-300 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none md:hidden"
      >
        <SheetTitle className="flex min-h-9 items-center pe-12 text-lg font-semibold tracking-tight">
          Menu Familinet
        </SheetTitle>
        <Dialog.Close
          aria-label="Tutup menu"
          render={
            <Button
              variant="outline"
              size="icon"
              className="absolute end-[7px] top-[4.5px] group-data-[scrolled=true]/sheet:end-4 group-data-[scrolled=true]/sheet:top-[5px] sm:end-[15px] sm:group-data-[scrolled=true]/sheet:end-6"
            />
          }
        >
          <SheetMenuIcon />
        </Dialog.Close>
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  )
}

function DeferredSheet({
  open,
  onOpenChange,
  ...contentProps
}: Pick<Dialog.Root.Props, "open" | "onOpenChange"> &
  React.ComponentProps<typeof SheetContent>) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent {...contentProps} />
    </Sheet>
  )
}

export { DeferredSheet }
