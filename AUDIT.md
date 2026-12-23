# Audit portfolio Ridha Fahmi Junaidi

23 Desember 2026 · Salinan Orca di `ahdirmai.cv`

## Temuan utama

Masalah paling mengganggu terjadi saat pengunjung memilih **Work** lalu membuka KassaPOS. Alamat berhenti di `/#work`. Perubahan hash memicu `popstate`, sementara kode transisi menunggu perubahan jalur halaman. Akibatnya, klik proyek berikutnya tidak diteruskan ke router. Versi baru menggunakan tautan Next.js dan scroll bawaan browser. Pengujian mencakup perjalanan dari beranda ke proyek, kembali ke daftar, dan lanjut ke proyek berikutnya.

| Bagian | Temuan awal | Perubahan |
| --- | --- | --- |
| Kesan pertama | Nama memenuhi hampir seluruh layar. Alasan untuk melihat karya sulit ditemukan. | Peran, domisili, fokus kerja, tombol karya dan GitHub muncul bersama nama. Komputer 3D jadi ciri visual. |
| Kredibilitas | Ada tempat foto kosong. Catatan desain masih merujuk persona contoh. Deskripsi menyamaratakan tahap tujuh produk. | Pengalaman kerja mengikuti CV. Hasil uji, proyek lokal, target pilot dan produk yang sudah diluncurkan dibedakan. |
| Waktu tunggu | Laporan lama mencatat loader 3,36 detik pada desktop dan 5,843 detik pada simulasi ponsel lambat. | Loader layar penuh dihapus. Konten dan poster tersedia sebelum modul 3D dimuat. Angka lama mengukur durasi loader, bukan kecepatan koneksi produksi. |
| Daftar karya | Gambar bergantung pada hover dan sulit ditemukan di layar sentuh. | Pengunjung bisa memilih model 3D, tangkapan layar asli atau daftar ringkas. Setiap proyek memiliki tautan langsung ke studi kasus. |
| Halaman detail | Bahasa berganti, data peran berulang, dan gambar sulit diperiksa di layar kecil. | Tiap halaman menampilkan peran spesifik, keputusan teknis dan hasil dalam bahasa Inggris. Setiap proyek menyertakan tiga gambar utama. TATAP dan UGC Lock masing-masing memiliki dua gambar tambahan di galeri. |
| Aksesibilitas | Transisi mengatur scroll dan visibilitas isi. | Pengunjung bisa menggulir biasa, memakai keyboard, dan membaca semua isi tanpa menunggu model 3D. |

## Model dan gerakan

Seluruh model dibuat secara lokal dari geometri dan tekstur khusus di `src/objects`. Tidak ada layanan 3D berbayar. Poster di `public/objects` dirender dari model yang sama. Objek ini ilustrasi produk. Bukti antarmuka aplikasi ada di bagian studi kasus.

| Lokasi | Gerakan sesuai scroll |
| --- | --- |
| Beranda | Komputer berputar perlahan dan keyboard sedikit bergeser. |
| TATAP | Garis bergerak melintasi kios, kemudian tanda centang muncul. Kamera pengunjung tidak diakses. |
| UGC Lock | Pengait gembok terangkat dan berputar. |
| KassaPOS | Struk keluar dari printer kasir. |
| VoxQueue | Gulungan kaset bergerak di dalam pemutar. |
| Tumpu | Tabung mesin cuci berputar untuk menggambarkan alur laundry. |
| Kanso | Kartu berpindah ke kolom berikutnya di papan Kanban. |
| FoundMe | Kartu digital membuka seperti kipas. |
| POS Custom | Tombol kalkulator tertekan bergantian. |
| DML LMS | Buku pelatihan terangkat dan bergeser satu per satu. |

Model dapat diputar dengan drag horizontal atau tombol panah kiri dan kanan. Tombol Home dan ikon reset mengembalikan sudutnya. Mengetuk komputer menampilkan banner asli ahdirmai.id. Di halaman detail, pengunjung dapat menjalankan aksi lewat tombol, ketukan pada objek, atau Enter saat model mendapat fokus.

Scroll vertikal dan pinch zoom tetap tersedia. Galeri berbagi satu renderer untuk semua kartu yang terlihat. Perangkat tanpa WebGL 2 serta browser yang melaporkan preferensi pengurangan gerak atau penghematan data menggunakan poster.

## Tema dan interaksi halaman detail

Tema awal mengikuti preferensi perangkat. Pilihan lewat tombol matahari atau bulan di header disimpan di browser. Warna antarmuka produk pada screenshot tidak diubah.

Di layar lebar, panel gambar mengikuti bagian yang sedang dibaca. Pengunjung juga bisa memilih judul bagian untuk melompat ke langkah tertentu. Di layar kecil atau saat pengurangan gerak aktif, setiap gambar mengikuti teksnya. Galeri mendukung zoom 2×, geser horizontal, panah keyboard dan Escape.

## Verifikasi dan batasan

- Build produksi, pemeriksaan tipe TypeScript dan lint dijalankan di workspace Orca.
- Playwright Chromium memeriksa navigasi, perbedaan frame saat scroll, kontrol model, 31 gambar, dialog, menu ponsel serta tiga tampilan galeri. Pengujian gestur pada simulasi ponsel mencakup geser vertikal di atas model, rotasi horizontal, ketukan dan penggantian preferensi gerak saat halaman terbuka.
- Lebar simulasi mencakup 320, 390, 768, 1024 dan 1366 piksel. Tinjauan visual tambahan menggunakan 1440 piksel.
- Pemeriksaan otomatis axe-core mencakup aturan WCAG 2.0 dan 2.1 tingkat A dan AA. Pengujian ini belum mencakup audit manual pembaca layar, Safari atau ponsel fisik.
- Peran dan riwayat kerja bersumber dari CV lokal. Angka hasil proyek mengikuti catatan masing-masing produk. TATAP dan UGC Lock dijalankan dengan data demo terpisah untuk merekam layar. Tes internal sembilan produk berada di luar cakupan audit portfolio.
- Proyek tetap lokal. Belum ada pengukuran jaringan publik atau data kunjungan produksi.
