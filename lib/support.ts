import { whatsappUrl } from "@/lib/whatsapp"

export const supportWhatsAppUrl = `${whatsappUrl}?text=${encodeURIComponent(
  "Halo Familinet, saya ingin meminta bantuan terkait layanan internet."
)}`

export const supportProfilesAreExamples = true
export const supportAvatarPlaceholder = "/images/support/avatar-placeholder.webp"

export const supportTechnicians = [
  {
    name: "Ardi Pratama",
    avatar: "",
    whatsappNumber: "",
  },
  {
    name: "Nisa Ramadhani",
    avatar: "",
    whatsappNumber: "",
  },
  {
    name: "Dimas Saputra",
    avatar: "",
    whatsappNumber: "",
  },
]

export const supportQuestions = [
  {
    id: "koneksi",
    question: "Apa yang bisa saya lakukan jika Wi-Fi tidak tersambung?",
    answer:
      "Periksa apakah router menyala dan kabel terpasang dengan baik. Matikan router, tunggu sekitar 30 detik, lalu nyalakan kembali. Jika masih bermasalah, hubungi tim bantuan dan sertakan warna atau kondisi lampu indikator router.",
  },
  {
    id: "kecepatan",
    question: "Kenapa koneksi Wi-Fi terasa lambat?",
    answer:
      "Coba gunakan Wi-Fi lebih dekat ke router dan hentikan unduhan besar di perangkat lain. Jika koneksi tetap lambat, beri tahu tim bantuan kapan gangguan mulai terjadi dan berapa perangkat yang terdampak.",
  },
  {
    id: "tagihan",
    question: "Bagaimana cara memeriksa tagihan dan pembayaran?",
    answer:
      "Hubungi tim bantuan lewat WhatsApp dan siapkan nama pelanggan atau nomor pelanggan jika ada. Tim bantuan dapat membantu memeriksa tagihan dan mengonfirmasi cara pembayaran.",
  },
  {
    id: "pemasangan",
    question: "Bagaimana cara menanyakan biaya dan jadwal pemasangan?",
    answer:
      "Kirim alamat pemasangan dan paket yang kamu minati melalui WhatsApp. Tim Familinet akan mengonfirmasi ketersediaan layanan, biaya pemasangan, dan pilihan jadwal.",
  },
  {
    id: "lapor",
    question: "Informasi apa yang perlu saya kirim saat melaporkan gangguan?",
    answer:
      "Sertakan nama pelanggan, alamat pemasangan, waktu mulai gangguan, dan gejalanya. Jika memungkinkan, lampirkan foto lampu indikator router.",
  },
]
