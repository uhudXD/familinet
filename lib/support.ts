import { whatsappUrl } from "@/lib/whatsapp"

export const supportWhatsAppUrl = `${whatsappUrl}?text=${encodeURIComponent(
  "Halo Familinet, saya ingin meminta bantuan terkait layanan internet."
)}`

export const supportAvatarPlaceholder = "/images/support/avatar-placeholder.webp"

export const supportContacts = [
  {
    name: "Bujil",
    avatar: "",
    whatsappNumber: "6283167426723",
  },
  {
    name: "ADMIN",
    avatar: "",
    whatsappNumber: "6285281459626",
  },
  {
    name: "Dede",
    avatar: "",
    whatsappNumber: "6285117138453",
  },
]
export const supportQuestions = [
  {
    id: "paket",
    question: "Apa saja paket internet rumah Familinet dan berapa harganya?",
    answer:
      "Tersedia Basic 10 Mbps seharga Rp185.000 per bulan, Family 20 Mbps seharga Rp285.000 per bulan, dan Platinum 30 Mbps seharga Rp360.000 per bulan. Semua paket memiliki kuota tanpa batas. Hubungi Familinet untuk memastikan ketersediaan di alamat Anda.",
  },
  {
    id: "perangkat",
    question: "Berapa banyak perangkat yang optimal untuk setiap paket?",
    answer:
      "Basic optimal untuk 1–5 perangkat, Family untuk 5–7 perangkat, dan Platinum untuk 6–15 perangkat. Kebutuhan sebenarnya dapat berbeda sesuai aktivitas dan kondisi jaringan di rumah.",
  },
  {
    id: "biaya-pemasangan",
    question: "Berapa biaya pemasangan internet rumah?",
    answer:
      "Biaya pemasangan dikonfirmasi oleh tim Familinet setelah alamat dan ketersediaan layanan diperiksa. Kirim alamat pemasangan melalui WhatsApp untuk mendapatkan rincian sebelum menyetujui jadwal.",
  },
  {
    id: "pemasangan",
    question: "Bagaimana cara mendaftar dan menjadwalkan pemasangan?",
    answer:
      "Pilih paket, lalu kirim nama paket dan alamat pemasangan melalui WhatsApp. Setelah ketersediaan dikonfirmasi, sepakati jadwal pemasangan dengan tim Familinet.",
  },
  {
    id: "pembayaran",
    question: "Bagaimana cara membayar tagihan bulanan?",
    answer:
      "Hubungi tim Familinet untuk meminta rincian tagihan, tanggal pembayaran, dan metode pembayaran yang berlaku. Informasi tersebut dikonfirmasi langsung oleh tim.",
  },
  {
    id: "bantuan-teknis",
    question: "Apa yang perlu dilakukan jika Wi-Fi atau internet bermasalah?",
    answer:
      "Periksa daya router dan sambungan kabel, lalu mulai ulang router. Jika gangguan berlanjut, hubungi bantuan Familinet dengan menyertakan nama pelanggan, alamat pemasangan, waktu gangguan, dan kondisi lampu router.",
  },
]
