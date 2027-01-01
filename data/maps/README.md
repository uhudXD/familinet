# Memperbarui peta Familinet

Ganti file lokal `familinet.kml` di folder ini dengan ekspor KML terbaru.
Lalu jalankan `pnpm sync:coverage`, atau cukup jalankan `pnpm dev` / `pnpm build`
karena keduanya menyinkronkan peta secara otomatis.

Script hanya mengambil koordinat `Point` dari Placemark. Nama, deskripsi,
metadata, dan geometry garis dari KML tidak dimasukkan ke GeoJSON publik.
File KML di folder ini diabaikan Git; commit GeoJSON hasil sinkronisasi di
`public/maps/familinet-service-points.geojson` agar deployment Vercel memakai
data terbaru.
