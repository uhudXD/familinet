type InternetPlan = {
  id: string
  name: string
  speed: number
  price: number
  features: readonly string[]
  label?: string
  featured?: boolean
}

export const planPrice = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
})

export const plans: readonly InternetPlan[] = [
  {
    id: "home-basic",
    name: "Basic",
    speed: 10,
    price: 185_000,
    features: [
      "Tanpa batas kuota",
      "Optimal untuk 1–5 perangkat",
      "Cocok untuk chat, browsing, dan belajar",
      "Dukungan penuh",
    ],
  },
  {
    id: "home-plus",
    name: "Family",
    label: "Rekomendasi Kami",
    featured: true,
    speed: 20,
    price: 285_000,
    features: [
      "Tanpa batas kuota",
      "Optimal untuk 5–7 perangkat",
      "Nyaman untuk streaming bersama",
      "Dukungan penuh",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    speed: 30,
    price: 360_000,
    features: [
      "Tanpa batas kuota",
      "Optimal untuk 6–15 perangkat",
      "Cocok untuk rumah dengan banyak aktivitas",
      "Dukungan penuh",
    ],
  },
]

export const voucherPlans = [
  {
    id: "3-jam",
    duration: "3 Jam",
    expiry: "1 hari",
    price: 2_000,
    resellerDescription: "Pilihan hemat untuk akses singkat.",
  },
  {
    id: "6-jam",
    duration: "6 Jam",
    expiry: "1 hari",
    price: 3_000,
    resellerDescription: "Akses lebih lama untuk aktivitas sehari-hari.",
  },
  {
    id: "12-jam",
    duration: "12 Jam",
    expiry: "1 hari",
    price: 5_000,
    resellerDescription: "Pilihan praktis untuk berbagai aktivitas online.",
  },
  {
    id: "7-hari",
    duration: "1 Minggu",
    expiry: "8 hari",
    price: 20_000,
    featured: true,
    resellerDescription: "Akses internet untuk kebutuhan mingguan.",
  },
  {
    id: "30-hari",
    duration: "30 Hari",
    expiry: "33 hari",
    price: 50_000,
    resellerDescription: "Pilihan akses untuk kebutuhan bulanan.",
  },
]
