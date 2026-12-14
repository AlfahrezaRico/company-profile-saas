# HANDOFF — logo, favicon, dan data terstruktur

Catatan untuk pekerjaan lanjutan di situs PT Al Karim Jaya Abadi (frontend Next.js + backend NestJS + admin Vite).

## Dari mana logo diambil

- Logo dan nama perusahaan di semua header dan footer dibaca dari `GET /api/company-profile` (field `logoUrl` dan `companyName`). Kalau logo kosong, halaman memakai monogram "AK" sebagai cadangan.
- Halaman yang memakai logo: beranda, daftar artikel, detail artikel, daftar portofolio, dan detail proyek. Sebelum perbaikan ini, dua halaman portofolio menulis "AK" langsung di kode sehingga logo dari CMS tidak pernah tampil di sana.

## Logo disimpan sebagai data URI, bukan berkas

- `/api/upload` menyimpan gambar sebagai berkas di Vercel Blob bila `BLOB_READ_WRITE_TOKEN` tersedia. Kalau tidak, ia menyimpan data URI base64 ke database.
- Data URI tidak bisa dipakai Google untuk logo organisasi, favicon, maupun `og:image`, dan membuat respons profil membengkak (pernah 216 KB).
- Karena itu `GET /api/company-profile` sekarang mengembalikan URL aset, bukan data URI:
  - `GET /api/company-profile/logo` — bytes logo, `Cache-Control` sehari di CDN.
  - `GET /api/company-profile/hero-bg` — bytes background hero.
- Di sisi frontend, `/brand/logo` meneruskan logo itu di domain sendiri. URL ini yang dipakai `og:image` dan data terstruktur, jadi logo bisa diganti dari CMS tanpa mengubah kode.
- Kalau nanti Vercel Blob diaktifkan, unggahan baru tersimpan sebagai berkas dan endpoint di atas hanya mengalihkan (redirect) ke URL Blob. Tidak ada perubahan kode yang diperlukan.

## Ikon tab (favicon) masih statis

Berkas berikut dibuat dari logo CMS dan disimpan di repo:

- `frontend/public/favicon.ico` (16/32/48)
- `frontend/public/icon.png` (512x512)
- `frontend/public/apple-icon.png` (180x180)
- `frontend/public/og-al-karim.jpg` (1200x630, untuk `og:image` dan `twitter:image`)

Kalau logo diganti di CMS, ikon tab dan gambar `og-al-karim.jpg` tidak ikut berubah. Langkah membuat ulang:

1. Unduh logo terbaru: `curl -sSL https://company-profile-backend-ivory.vercel.app/api/company-profile/logo -o logo.png`
2. Potong bagian lambang saja (bagian kiri), lalu jadikan persegi dengan latar putih:
   `magick logo.png -crop 152x231+0+0 +repage -background white -alpha remove -gravity center -extent 231x231 -resize 512x512 frontend/public/icon.png`
3. `magick frontend/public/icon.png -resize 180x180 frontend/public/apple-icon.png`
4. `magick frontend/public/icon.png -define icon:auto-resize=48,32,16 frontend/public/favicon.ico`
5. `magick -size 1200x630 xc:white \( logo.png -resize 700x \) -gravity center -geometry +0-30 -composite -fill '#700020' -draw 'rectangle 0,606 1200,630' -quality 90 frontend/public/og-al-karim.jpg`
6. Commit dan push seperti biasa.

Angka 152x231 mengikuti ukuran logo yang sekarang (600x231 dengan lambang di kiri). Kalau proporsi logo baru berbeda, sesuaikan lebar potongannya.

## Data terstruktur

`frontend/src/app/layout.tsx` memuat JSON-LD `@graph`: Organization (logo, alamat, telepon, email, contactPoint), WebSite, dan tiga Service. Alamat, telepon, dan email ditulis di berkas itu, bukan diambil saat build, supaya halaman tetap statis. Kalau kontak resmi berubah di CMS, ubah juga di `layout.tsx`; kalau tidak, data terstruktur akan berbeda dari halaman kontak.

Alamat yang dipakai adalah alamat di CMS (Rukan Graha Kencana, Blok A, Jl. Perjuangan No. 88, Kebon Jeruk, Jakarta Barat) atas keterangan langsung dari klien. Jangan diganti tanpa konfirmasi klien.
