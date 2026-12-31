import type { Metadata } from "next"

const configuredUrl = new URL(
  process.env.SITE_URL || "https://familinet.vercel.app"
)

if (
  configuredUrl.protocol !== "https:" ||
  configuredUrl.pathname !== "/" ||
  configuredUrl.search ||
  configuredUrl.hash ||
  configuredUrl.username ||
  configuredUrl.password
) {
  throw new Error("SITE_URL must be the public HTTPS origin without a path.")
}

export const siteOrigin = configuredUrl.origin

export const siteIsIndexable =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")

const pages = {
  "/": {
    title: "WiFi Rumah Tanpa Batas Kuota Mulai Rp185 Ribu | Familinet",
    description:
      "WiFi rumah Familinet tanpa batas kuota mulai Rp185 ribu per bulan. Cek ketersediaan pemasangan di alamatmu melalui WhatsApp.",
  },
  "/paket": {
    title: "Paket Internet Rumah dan Voucher Wi-Fi | Familinet",
    description:
      "Bandingkan harga dan kecepatan paket internet rumah Familinet, atau pilih voucher Wi-Fi sesuai durasi yang Anda butuhkan.",
  },
  "/tentang-kami": {
    title: "Tentang Kami | Familinet",
    description:
      "Kenali Familinet, penyedia internet rumah dan mitra Timor Lintas Nusantara, serta visi dan misi kami dalam melayani pelanggan.",
  },
  "/bantuan": {
    title: "Pusat Bantuan | Familinet",
    description:
      "Temukan solusi gangguan Wi-Fi, informasi tagihan dan pemasangan, serta cara menghubungi tim bantuan Familinet.",
  },
  "/reseller-voucher-wifi": {
    title: "Reseller Voucher WiFi Familinet | Peluang Usaha Lokal",
    description:
      "Tambah pilihan dagangan dan peluang penghasilan dengan menjadi reseller voucher WiFi Familinet. Cek pilihan voucher dan konsultasikan skema lewat WhatsApp.",
  },
}

export const indexablePaths = Object.keys(pages)

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path]
  const url = new URL(path, siteOrigin).href
  const image = {
    url: new URL("/images/familinet-social.webp", siteOrigin).href,
    width: 1080,
    height: 1080,
    alt: "Familinet, sahabat koneksi keluarga dengan maskot rumah biru",
  }

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: "Familinet",
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}
