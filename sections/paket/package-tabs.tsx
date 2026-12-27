import { House, Ticket } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PackageOrder,
  packageOrderSectionId,
} from "@/sections/paket/package-order"
import { Pricing } from "@/sections/shared/pricing"

export function PackageTabs() {
  return (
    <Tabs defaultValue="rumah" className="page-stack">
      <div className="page-container max-w-sm">
        <TabsList aria-label="Jenis paket internet">
          <TabsTrigger value="rumah">
            <House aria-hidden="true" className="size-4 shrink-0" />
            Rumahan
          </TabsTrigger>
          <TabsTrigger value="voucher">
            <Ticket aria-hidden="true" className="size-4 shrink-0" />
            Voucher
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="rumah">
        <div className="page-stack">
          <Pricing orderSectionId={packageOrderSectionId} />
          <PackageOrder />
        </div>
      </TabsContent>
      <TabsContent value="voucher">
        <Pricing variant="voucher" />
      </TabsContent>
    </Tabs>
  )
}
