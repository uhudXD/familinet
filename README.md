# Familinet

## Jalankan dan periksa secara lokal

Gunakan Node.js 26 dan pnpm 11.20.0. Jalankan `pnpm dev` untuk pengembangan. Untuk memeriksa build produksi, jalankan perintah berikut dari root proyek.

```powershell
pnpm install --frozen-lockfile
pnpm lint
pnpm build
pnpm typecheck
pnpm start
```

## Upload ke GitHub

1. Buat repositori kosong di GitHub. Biarkan opsi README, lisensi, dan `.gitignore` kosong karena proyek ini sudah punya riwayat Git.
2. Buka PowerShell di root proyek. Ganti `USERNAME` dan `NAMA-REPO` dengan pemilik dan nama repositorimu.

```powershell
git status --short
git add -- .
git diff --cached --stat
git commit -m "Siapkan website Familinet"
git branch -m main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Pastikan kode, `pnpm-lock.yaml`, aset di `public`, dan komponen di `sections` masuk commit. Simpan file `.env.local` dan konfigurasi produksi di luar Git. [Panduan GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

## Deploy ke Vercel

1. Di dashboard Vercel, pilih **Add New → Project**, hubungkan GitHub, lalu **Import** repositori Familinet.
2. Gunakan preset **Next.js**, root direktori proyek, Node.js **26.x**, dan branch produksi `main`. Biarkan perintah instalasi dan build mengikuti preset.
3. Tambahkan variabel berikut ke environment **Production**, lalu pilih **Deploy**. Jika variabel baru ditambahkan setelah build pertama, jalankan **Redeploy**.

| Variabel                       | Nilai produksi                                                                                                              |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                     | Opsional jika memakai `https://familinet.vercel.app`. Isi dengan origin HTTPS tanpa path jika memakai domain produksi lain. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`  | Nomor resmi WhatsApp Familinet dalam format internasional, hanya angka, diawali `62` untuk nomor Indonesia.                 |
| `ENABLE_EXPERIMENTAL_COREPACK` | `1`. Tambahkan juga ke **Preview** supaya Vercel memakai versi pnpm dari `package.json` untuk kedua environment.            |
| `NEXT_PUBLIC_GA_ID`            | Opsional. Isi dengan Measurement ID Google Analytics, misalnya `G-XXXXXXXXXX`.                                              |

Server development dan deployment Preview Vercel memakai `noindex`. Build produksi memakai canonical `https://familinet.vercel.app` secara default. Tanpa nomor WhatsApp resmi, CTA memakai nomor dummy. Sebelum peluncuran komersial, cek tarif voucher contoh di `lib/plans.ts` dan data teknisi di `lib/support.ts`. Setelah deploy, cek route utama, tombol WhatsApp, URL yang menghasilkan 404, serta `/robots.txt` dan `/sitemap.xml` di domain produksi. [Integrasi Git Vercel](https://vercel.com/docs/git) · [Variabel environment Vercel](https://vercel.com/docs/environment-variables) · [Package manager Vercel](https://vercel.com/docs/package-managers)
