import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type CoverageMapProps = {
  embedUrl: string
  title: string
  className?: string
}

export function CoverageMap({ embedUrl, title, className }: CoverageMapProps) {
  return (
    <Card className={cn("overflow-hidden p-0", className)}>
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block aspect-video w-full border-0"
      />
    </Card>
  )
}
