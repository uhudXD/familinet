import Image from "next/image"

import { cn } from "@/lib/utils"

export function PoweredBy({
  logoClassName,
  eager = false,
}: {
  logoClassName?: string
  eager?: boolean
}) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <Image
        src="/logo/tln.webp"
        alt="Logo Timor Lintas Nusantara"
        width={1000}
        height={1056}
        loading={eager ? "eager" : "lazy"}
        className={cn("h-7 w-auto shrink-0", logoClassName)}
      />
      <div className="grid gap-0.5">
        <span className="text-xs leading-none">Powered by</span>
        <span className="text-xs leading-tight font-semibold">
          TIMOR LINTAS NUSANTARA
        </span>
      </div>
    </div>
  )
}
