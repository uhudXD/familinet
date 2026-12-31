import { whatsappUrl } from "@/lib/whatsapp"

const resellerMessage =
  "Halo Familinet, saya mau jadi reseller voucher. Nama saya ..., lokasi saya di ..."

const resellerUrl = new URL(whatsappUrl)
resellerUrl.searchParams.set("text", resellerMessage)

export const resellerWhatsAppUrl = resellerUrl.href
