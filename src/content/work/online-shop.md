# Online Shop

Showroom mobil listrik untuk membandingkan kendaraan, melihat estimasi cicilan, dan memilih antara membeli atau mengajukan test drive.

[Buka studi kasus](http://127.0.0.1:3000/work/online-shop) · [Lihat screenshot](../../../public/work/online-shop)

## Memisahkan minat dari pembelian

Calon pembeli mobil biasanya ingin melihat harga, jarak tempuh, dan opsi pembayaran sebelum memutuskan. Saya mengadaptasi etalase retail agar pengunjung bisa masuk ke keranjang atau menghubungi tim penjualan. Permintaan konsultasi dan test drive disimpan terpisah dari pesanan.

![Beranda showroom dengan harga serta pilihan beli dan test drive](../../../public/work/online-shop/01-showroom.webp)

## Membandingkan tujuh kendaraan

Katalog contoh berisi tujuh kendaraan dalam tiga kategori. Pengunjung dapat mencari model dan menyaring berdasarkan kategori, harga, atau rating. Di halaman kendaraan, tab spesifikasi berganti tanpa menutup galeri foto atau menyembunyikan harga.

![Katalog tujuh kendaraan dengan filter](../../../public/work/online-shop/02-catalog.webp)

![Tab baterai dan pengisian daya di halaman detail](../../../public/work/online-shop/03-specifications.webp)

## Menjajaki opsi pembayaran

Simulasi menampilkan perubahan estimasi bulanan saat uang muka atau tenor diganti. Pengunjung dapat melanjutkan ke formulir test drive jika masih ingin berkonsultasi sebelum membeli.

![Contoh simulasi dengan uang muka 30 persen dan tenor 48 bulan](../../../public/work/online-shop/04-installments.webp)

![Formulir permintaan test drive atau konsultasi](../../../public/work/online-shop/05-test-drive.webp)

## Lingkungan demo

- Laravel 12, Inertia, React, Tailwind CSS dan SQLite.
- Branch lokal `example/car-dealership-landing` di Laravel Herd, commit `ad14eee`.
- Lima screenshot diambil dari browser 1440 × 900 pada skala 2×. Foto, spesifikasi dan harga berasal dari data contoh bawaan. Foto stok dapat berbeda dari model yang tercantum.
- Pengambilan gambar mencakup pergantian tab spesifikasi dan perubahan simulasi. Tidak ada pesanan atau formulir kontak yang dikirim.
