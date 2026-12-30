import { MessageCircle } from "lucide-react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  supportAvatarPlaceholder,
  supportContacts,
} from "@/lib/support"

export function Contacts() {
  return (
    <section aria-labelledby="kontak-kami" className="page-container">
      <div data-reveal className="mx-auto max-w-xl space-y-2 text-center">
        <h2
          id="kontak-kami"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Kontak kami
        </h2>
        <p className="text-muted-foreground">
          Hubungi tim Familinet melalui WhatsApp untuk informasi pemasangan dan bantuan layanan.</p>
      </div>
      <div className="mx-auto mt-17 grid max-w-sm gap-x-5 gap-y-16 md:max-w-5xl md:grid-cols-3">
        {supportContacts.map(({ name, avatar, whatsappNumber }, index) => (
          <Card
            key={name}
            data-reveal
            className="group flex flex-col items-center gap-4 px-4 pb-6 text-center sm:px-5"
          >
            <div className="-mt-12 size-24 overflow-hidden rounded-full bg-muted ring-6 ring-background md:group-nth-2:-translate-y-2 md:group-nth-2:scale-110">
              <Image
                src={avatar || supportAvatarPlaceholder}
                alt={`Avatar ${name}`}
                width={96}
                height={96}
                className="size-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold">{name}</h3>
              <Badge>{index === 0 ? "Kontak utama" : "Kontak Familinet"}</Badge>
              <p className="text-sm text-muted-foreground">
                {whatsappNumber.replace(/^62/, "0")}
              </p>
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
