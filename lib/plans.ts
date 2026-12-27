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
    name: "Home Basic",
    label: "Ekonomis",
    speed: 10,
    price: 175_000,
    features: [
      "Tanpa batas kuota",
      "Optimal untuk 1–5 perangkat",
      "Dukungan penuh",
    ],
  },
  {
    id: "home-plus",
    name: "Home Plus",
    label: "Terbaik",
    featured: true,
    speed: 20,
    price: 275_000,
    features: [
      "Tanpa batas kuota",
      "Optimal untuk 5–7 perangkat",
      "Dukungan penuh",
    ],
  },
  {
    id: "home-premium",
    name: "Home Premium",
    speed: 30,
    price: 350_000,
    features: [
      "Tanpa batas kuota",
      "Optimal untuk 8–15 perangkat",
      "Dukungan penuh",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    label: "Spesial",
    speed: 50,
    price: 500_000,
    features: ["Tanpa batas kuota", "Masa aktif 1 bulan", "Dukungan penuh"],
  },
]

// Tarif contoh. Ganti dengan durasi dan harga resmi sebelum dipublikasikan.
export const voucherPlans = [
  { id: "2-jam", duration: "2 Jam", price: 2_000 },
  { id: "6-jam", duration: "6 Jam", price: 3_000 },
  { id: "1-hari", duration: "1 Hari", price: 5_000, featured: true },
  { id: "3-hari", duration: "3 Hari", price: 12_000 },
  { id: "7-hari", duration: "7 Hari", price: 20_000 },
  { id: "30-hari", duration: "30 Hari", price: 60_000 },
]
