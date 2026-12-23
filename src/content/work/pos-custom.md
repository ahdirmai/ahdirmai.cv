# POS Custom — Omnichannel Retail POS & E-Commerce Suite

> **Satu sistem untuk kasir toko fisik, etalase e-commerce pelanggan, hutang-piutang, hingga laporan pajak PPh 23.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Full-Stack Engineer & Product Customizer |
| **Tahun** | 2026 |
| **Stack** | Laravel 12 · Inertia · React · Tailwind · Spatie Permission · DomPDF · Picqer Barcode · Laravolt Indonesia |

![Layar kasir POS omnichannel pos-custom](./screenshots/04-pos-cashier.webp)

## 1. Context
Retail dan distributor Indonesia menjalankan toko fisik dan pemesanan online terpisah: stok dan promo tidak sinkron, transaksi tempo (<span class="hl hl--matcha">nota barang</span>) tercecer, dan rekap PPh 23 serta struk thermal dikerjakan di alat terpisah.

## 2. Idea
Merekayasa fondasi open-source Laravel + Inertia menjadi platform omnichannel: satu katalog untuk kasir dan storefront pelanggan, toggle <span class="hl hl--matcha">Bayar Belakangan</span> di meja kasir, ongkir lintas wilayah, gerbang Midtrans/Xendit, serta estimasi profit per unit di setiap kartu produk.

## 3. Craft
- Modul terpisah yang bersih: `Apps\*` (POS, Piutang, Hutang, Flash Sale, Blog CMS), `Reports\*` (Sales, Profit, PPh 23), `User\*` (Storefront, Checkout, Wishlist).
- Cetak dokumen lokal: invoice PDF, receipt thermal 58/80mm, label barcode (`picqer/php-barcode-generator`).
- Kasir cepat: fokus barcode dengan `/`, nominal cepat, mode terang/gelap, RBAC `spatie/laravel-permission`.

![Storefront e-commerce pelanggan](./screenshots/01-storefront-home.webp)

![Dashboard KPI dan profit per produk](./screenshots/03-admin-dashboard.webp)

![Laporan pajak PPh 23](./screenshots/07-reports-pph23.webp)

## 4. Outcome
20+ modul operasional bersatu dalam satu aplikasi ringan: sumber kebenaran tunggal untuk retail fisik dan online, jalan di Herd maupun MySQL produksi dengan seeder demo lengkap, dan fitur lokal konkret (piutang, thermal 58/80mm, ongkir Indonesia, PPh 23) yang melampaui POS demo standar.
