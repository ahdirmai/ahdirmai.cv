# UGC Lock

**Satu halaman untuk membagikan materi dan melacak asal unduhan.** Kreator X dan Threads bisa menghubungkan unggahan dengan file, panduan, dan laporan aktivitas.

[Studi kasus di portfolio](http://127.0.0.1:3000/work/ugc-lock) · [Berkas screenshot](../../../../public/work/ugc-lock)

## Masalah

Satu paket materi bisa dipromosikan lewat beberapa unggahan. Jumlah unduhan saja belum menjawab unggahan mana yang membawa pembaca, atau di langkah mana mereka berhenti.

## Alur produk

### Menyiapkan materi

Kreator mengisi judul, deskripsi, tautan unggahan dan panduan Markdown. Pratinjau di sebelah editor menampilkan hasilnya saat isi atau tema berubah. Galeri memuat sembilan tema, dengan tiga pilihan untuk paket gratis.

![Editor Frame Study Kit dan pratinjau langsung di sisi kanan](../../../../public/work/ugc-lock/01-editor.webp)

### Membuka halaman publik

Pengunjung melihat isi paket sebelum memilih untuk melanjutkan. Mereka menempel tautan unggahan, menekan tombol Follow, lalu membuka akses. Aplikasi mencatat klik Follow. Status mengikuti akun di platform sosial tidak diverifikasi.

![Halaman publik Frame Study Kit dengan rincian file dan tiga tahap akses](../../../../public/work/ugc-lock/02-reference.webp)

### Membaca hasil per unggahan

Funnel membedakan tampilan halaman, tautan yang cocok, klik Follow, akses terbuka, dan pengambilan file. Kreator dapat melihat hitungan per materi atau per unggahan, lalu memilih rentang waktu.

![Funnel lokal untuk Frame Study Kit dengan rincian berdasarkan unggahan](../../../../public/work/ugc-lock/03-funnel.webp)

## Implementasi

| Bagian | Teknologi dan tanggung jawab |
| --- | --- |
| Web | Next.js 16 App Router, React 19 dan CSS |
| API | Node.js, Express 5 dan TypeScript untuk pengelolaan materi, akses dan pencatatan aktivitas |
| Data | MySQL 8.4 dengan migrasi SQL |
| Konten | File ZIP, PDF atau Markdown, pratinjau tema dan panduan yang dirender di server |

## Verifikasi demo

Pada 23 Desember 2026, sebuah workspace uji dibuat di salinan lokal dengan MySQL terpisah. Paket contoh Frame Study Kit diterbitkan di aplikasi lokal. Dua pemuatan halaman menghasilkan satu pemeriksaan tautan yang cocok, satu klik Follow, satu akses terbuka, dan satu unduhan file. Koneksi keluar dari browser diblokir selama pengambilan gambar. Tidak ada akun sosial yang diikuti.

Angka pada laporan merupakan hitungan peristiwa uji. Satu orang bisa menghasilkan beberapa tampilan. Hasil ini tidak mengukur konversi pengguna produksi. Pembayaran tidak diuji.

## Tampilan tambahan

[Galeri tema](../../../../public/work/ugc-lock/04-themes.webp) · [Halaman pengenalan](../../../../public/work/ugc-lock/05-landing.webp)

Kelima screenshot berasal dari browser berukuran 1440 × 900 dengan skala 2×. Nama produk mengikuti antarmuka dan dokumentasi proyek di folder `ucg-lock`.
