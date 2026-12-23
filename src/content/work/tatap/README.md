# TATAP

**Presensi sekolah dari gerbang sampai kelas.** Petugas mencatat kedatangan, guru memeriksa kehadiran per jam pelajaran, dan wali kelas meninjau siswa yang perlu ditindaklanjuti.

[Studi kasus di portfolio](http://127.0.0.1:3000/work/tatap) · [Berkas screenshot](../../../../public/work/tatap)

## Masalah

Siswa yang sudah masuk gerbang bisa saja melewatkan pelajaran. Jika sekolah hanya mencatat jam kedatangan, wali kelas sulit membedakan keterlambatan, izin, dan ketidakhadiran di kelas.

## Keputusan produk

### Ringkasan untuk kepala sekolah

Dashboard memisahkan kehadiran harian, keterlambatan dan ketidakhadiran. Kepala sekolah bisa membandingkan tren tujuh hari dengan kondisi per tingkat, lalu memilih kasus yang perlu ditinjau.

![Dashboard sekolah dengan tren kehadiran dan rincian per tingkat](../../../../public/work/tatap/01-dashboard.webp)

### Monitor untuk petugas gerbang

Petugas melihat waktu, arah dan metode pemindaian. Daftar keterlambatan dipisahkan agar petugas dapat menindaklanjuti alasan yang belum tercatat. Saat koneksi terputus, kios menyimpan kejadian yang didukung dalam antrean IndexedDB. QR dinamis memerlukan koneksi.

![Monitor gerbang demo dengan riwayat pemindaian dan daftar keterlambatan](../../../../public/work/tatap/02-gate.webp)

### Tindak lanjut untuk wali kelas

Layar perwalian menunjukkan pemicu peringatan dan batas semester yang digunakan. Guru bisa membedakan pelanggaran poin, keterlambatan, alpa berulang, dan bolos per jam sebelum mengambil tindakan.

![Daftar peringatan siswa beserta pemicu dan ambang semester](../../../../public/work/tatap/03-early-warning.webp)

## Implementasi

| Bagian | Teknologi dan tanggung jawab |
| --- | --- |
| Aplikasi | Laravel 12, PHP 8.4, Inertia 2, React 19, TypeScript dan Tailwind CSS |
| Data | PostgreSQL 16 dengan pgvector, Redis atau Valkey untuk layanan pendukung |
| Kios | Antrean lokal, sinkronisasi ulang dan pencatatan peristiwa gerbang |
| Layanan tambahan | Rust dan ONNX Runtime untuk pemrosesan wajah, integrasi WhatsApp untuk kabar ke orang tua |

## Verifikasi demo

Pada 23 Desember 2026, salinan aplikasi dijalankan dengan PostgreSQL terpisah dan data sintetis dari `DemoSchoolSeeder`. Dashboard menampilkan tujuh dari delapan siswa hadir, dua terlambat dan dua siswa dalam pantauan perwalian. Angka tersebut hanya menggambarkan skenario demo. Pengujian mencakup tampilan dashboard, monitor gerbang, peringatan dini dan pratinjau laporan. Kamera, pengenalan wajah langsung, dan pengiriman WhatsApp tidak diuji.

## Tampilan tambahan

[Halaman pengenalan](../../../../public/work/tatap/04-landing.webp) · [Ilustrasi alur gerbang dan notifikasi di situs produk](../../../../public/work/tatap/05-showcase.webp)

Kelima screenshot berasal dari browser berukuran 1440 × 900 dengan skala 2×. Dua gambar terakhir menunjukkan situs pengenalan yang memiliki data ilustrasinya sendiri.
