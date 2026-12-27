import { MessageCircle } from "lucide-react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  supportAvatarPlaceholder,
  supportProfilesAreExamples,
  supportTechnicians,
} from "@/lib/support"

export function Technicians() {
  return (
    <section aria-labelledby="teknisi" className="page-container">
      <div data-reveal className="mx-auto max-w-xl space-y-2 text-center">
        <h2
          id="teknisi"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Kontak teknisi
        </h2>
        <p className="text-muted-foreground">
          {supportProfilesAreExamples
            ? "Profil teknisi di bawah ini merupakan contoh. Gunakan kontak pusat bantuan untuk melaporkan gangguan."
            : "Hubungi teknisi untuk bantuan pemasangan atau gangguan koneksi."}
        </p>
      </div>
      <div className="mx-auto mt-17 grid max-w-sm gap-x-5 gap-y-16 md:max-w-5xl md:grid-cols-3">
        {supportTechnicians.map(({ name, avatar, whatsappNumber }) => (
          <Card
            key={name}
            data-reveal
            className="group flex flex-col items-center gap-4 px-4 pb-6 text-center sm:px-5"
          >
            <div className="-mt-12 size-24 overflow-hidden rounded-full bg-muted ring-6 ring-background md:group-nth-2:-translate-y-2 md:group-nth-2:scale-110">
              <Image
                src={avatar || supportAvatarPlaceholder}
                alt=""
                width={96}
                height={96}
                className="size-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold">{name}</h3>
              <Badge>Teknisi jaringan</Badge>
            </div>
            {whatsappNumber ? (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                aria-label={`WhatsApp ${name}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline" })}
              >
                <MessageCircle aria-hidden="true" />
                WhatsApp {name}
              </a>
            ) : (
              <p className="text-sm text-muted-foreground">
                Kontak langsung belum tersedia
              </p>
            )}
          </Card>
        ))}
      </div>
    </section>
  )
}
