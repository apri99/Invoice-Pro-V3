# SOP Invoice-Pro V3

## Tujuan
Membuat invoice horizontal bergaya kasir modern, dengan fitur export dan PWA stabil.

## Langkah Penggunaan
1. Buka `index.html` di browser.
2. Isi data client, tanggal, dan item invoice di sidebar kiri.
3. Tambahkan logo via drag & drop.
4. Klik "PDF" atau "Word" untuk menyimpan.
5. Install sebagai PWA jika diakses via browser mobile.

## Struktur Folder
- `index.html`: tampilan utama
- `style.css`: gaya horizontal grid
- `script.js`: logika interaktif
- `manifest.json`: konfigurasi PWA
- `service-worker.js`: cache offline
- `docs/SOP.md`: dokumentasi warisan

## Catatan
- Layout horizontal: kiri input, kanan preview.
- Bisa diwariskan ke tim lain.
- Folder `assets/logo/` untuk logo tim.