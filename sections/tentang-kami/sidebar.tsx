import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { PoweredBy } from "@/components/powered-by"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function AboutSidebar() {
  return (
    <aside
      aria-label="Kontak dan mitra Familinet"
      className="grid gap-4 self-start lg:sticky lg:top-28 lg:col-start-1 lg:row-start-1"
    >
      <Card data-reveal className="space-y-5 p-5 sm:p-6">
        <Image
          src="/logo/familinet-underline.svg"
          alt="Familinet"
          width={695}
          height={280}
          className="h-12 w-auto"
        />
        <h2 id="about-support-heading" className="text-lg font-semibold">
          Pusat Bantuan
        </h2>
        <dl className="grid gap-3 text-sm">
          <div>
            <dt className="font-medium">Alamat kantor</dt>
            <dd className="mt-1 text-muted-foreground">Belum tersedia.</dd>
          </div>
          <div>
            <dt className="font-medium">Nomor telepon</dt>
            <dd className="mt-1 text-muted-foreground">Belum tersedia.</dd>
          </div>
        </dl>
        <Link
          href="/bantuan"
          prefetch={false}
          className={buttonVariants({ variant: "outline" })}
        >
          Pusat Bantuan <ArrowRight aria-hidden="true" />
        </Link>
      </Card>
      <Card
        data-reveal
        className="space-y-3 border-primary bg-primary p-5 text-primary-foreground sm:p-6"
      >
        <h2 className="text-base font-semibold">Mitra jaringan</h2>
        <PoweredBy logoClassName="h-11" />
      </Card>
    </aside>
  )
}
