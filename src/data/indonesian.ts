import { experience, projects, type Project } from './site';

const jobs = [
  ['Junior ==SAP ABAP== Fiori Officer', 'Agu 2026 – Sekarang',
    'Saya membuat layanan ABAP dan ==CDS view== untuk aplikasi SAP Fiori, serta mengembangkan dasbor SAP Analytics Cloud untuk tim energi dan logistik.'],
  ['Lead ==Implementasi AI==', 'Apr – Jul 2026',
    'Saya mengintegrasikan agen AI ke alur kerja internal, menyetel kueri stok antartoko, serta ==mengotomatiskan absensi== dan laporan KPI.'],
  ['==Web Developer==', 'Jan 2023 – Feb 2026',
    'Saya memimpin pengerjaan lima modul pertama hulutalent.id dan ==mempercepat respons API== dengan meninjau kueri basis data dan logika backend.'],
  ['Magang ==Web Developer==', 'Agu – Des 2022',
    'Saya membangun ==FilesGI==, sistem pengelolaan berkas untuk Guru Inovatif, mulai dari skema basis data sampai antarmuka web.'],
];

export const pengalaman = experience.map((job, index) => {
  const [title, date, detail] = jobs[index];
  return { ...job, title, date, detail };
});

type Translation = Pick<Project, 'category' | 'highlight' | 'object' | 'role' | 'summary' | 'outcome'> & {
  chapters: [heading: string, text: string, caption: string][];
  extras?: [heading: string, caption: string][];
};

const translations: Record<string, Translation> = {
  tatap: {
    category: 'Kehadiran siswa',
    highlight: 'Dari ==gerbang sekolah== hingga tiap pelajaran',
    object: 'Ilustrasi kios absensi TATAP dengan garis pemindai yang bergerak',
    role: 'Pengembangan full-stack',
    summary: 'Siswa bisa tiba di sekolah tetapi ==melewatkan pelajaran==. TATAP membantu staf menemukan selisih itu.',
    chapters: [
      ['Mulai dari hari ini', 'Pimpinan sekolah perlu tahu apa yang berubah pagi ini. Saya memisahkan kehadiran, keterlambatan, dan pelajaran yang terlewat, lalu menampilkan ==tren mingguan== bersama rincian per jenjang. Staf bisa mulai dari ringkasan sekolah dan menelusuri satu kelompok.', 'Sekolah demo mencatat tujuh dari delapan siswa hadir. Semua data bersifat sintetis.'],
      ['Telusuri kedatangan', 'Pemindaian gerbang mencatat waktu, arah, dan metode. Saya menempatkan kasus keterlambatan yang belum diberi alasan di samping log langsung. Saat koneksi putus, kios ==mengantrekan kejadian yang didukung== di IndexedDB untuk disinkronkan. QR dinamis tetap memerlukan koneksi.', 'Panel gerbang memisahkan pemindaian terbaru dari keterlambatan yang belum diberi alasan.'],
      ['Jelaskan pemicu peringatan', 'Wali kelas memerlukan konteks untuk menindaklanjuti peringatan. Saya menampilkan setiap pemicu bersama ==ambang semester==, agar guru tahu apakah masalahnya berupa absen, keterlambatan berulang, atau pelajaran yang terlewat.', 'Dua siswa yang ditandai pada demo ini sama-sama melampaui ambang poin.'],
    ],
    extras: [
      ['Mengenal TATAP', 'Situs publik memperkenalkan fitur absensi dan pemberitahuan untuk orang tua.'],
      ['Dari gerbang ke orang tua', 'Ilustrasi memperlihatkan contoh pemindaian di kios dan notifikasi untuk orang tua.'],
    ],
    outcome: 'Dalam demo lokal, staf dapat menelusuri angka kehadiran hingga ==catatan gerbang per siswa== dan meninjau dua catatan yang ditandai. Studi kasus ini memakai data contoh.',
  },
  'ugc-lock': {
    category: 'Publikasi untuk kreator',
    highlight: 'Telusuri ==unduhan== sampai ke postingan asal',
    object: 'Gembok kuning UGC Lock dengan batang logam yang dapat bergerak',
    role: 'Pengembangan full-stack',
    summary: 'Satu paket bisa muncul di beberapa postingan. UGC Lock menunjukkan kepada kreator ==postingan mana yang menghasilkan unduhan==.',
    chapters: [
      ['Buat paket sekali', 'Saya menempatkan editor di samping ==pratinjau langsung==. Kreator bisa menambah berkas, menulis panduan Markdown, dan mengaitkan postingan promosi. Sembilan tema memakai konten yang sama, jadi konten tetap utuh saat tema diganti.', 'Kreator menyunting Frame Study Kit sambil melihat pratinjau tema Noir.'],
      ['Tunjukkan isi paket', 'Pengunjung bisa melihat daftar berkas, lalu menempelkan tautan postingan asal, mengeklik Follow, dan membuka paket. Aplikasi ==mencatat klik==. Status mengikuti akun di X atau Threads berada di luar verifikasi aplikasi.', 'Halaman publik memasangkan daftar isi paket dengan tiga langkah untuk membukanya.'],
      ['Hitung setiap langkah', 'Saya memisahkan kunjungan, tautan yang cocok, klik Follow, pembukaan akses, dan ==unduhan selesai==. Kreator bisa membandingkan kejadian per paket atau per postingan dan melihat di mana pengunjung berhenti.', 'Pengujian lokal mencatat dua kunjungan dan satu unduhan. Angka ini menghitung kejadian.'],
    ],
    extras: [
      ['Galeri tema', 'Galeri membandingkan beberapa tata letak dengan paket contoh yang sama.'],
      ['Mengenal UGC Lock', 'Situs publik memberi contoh pengalaman pengunjung saat membuka paket.'],
    ],
    outcome: 'Saya menerbitkan paket contoh secara lokal hingga berhasil diunduh. Alur analitik menghubungkan unduhan itu ke ==postingan asal==. Semua angka berasal dari pengujian tersebut.',
  },
  kassapos: {
    category: 'Aplikasi kasir offline-first',
    highlight: 'Pesanan kafe tetap berjalan saat ==offline==',
    object: 'Printer termal yang mengeluarkan struk kafe',
    role: 'Engineer full-stack dan arsitek sistem',
    summary: 'Kasir kafe yang tetap menerima pesanan tunai saat ==Wi-Fi putus==.',
    chapters: [
      ['Pesanan tetap berjalan tanpa Wi-Fi', 'Di jam sibuk, kasir perlu mengubah pesanan, menerima pembayaran, dan melayani pelanggan berikutnya. Setiap transaksi offline tersimpan di IndexedDB dengan ==ID lokal unik==. Sinkronisasi ulang memakai ID yang sama agar penjualan tidak tercatat dua kali.', 'Kasir dapat mengubah minuman dan menerima pembayaran dari satu layar.'],
      ['Dari kasir ke dapur', 'Saya membagi panel dapur menjadi ==tiga stasiun==. Socket.IO mengirim pembaruan pesanan ke tiap stasiun agar tim bisa mengikuti tiket dari antrean hingga proses persiapan.', 'Panel dapur mengelompokkan pesanan menurut stasiun dan status persiapan.'],
      ['Biaya bahan tiap gelas', 'Kafe membeli susu per liter dan menjualnya per gelas. Saya menambahkan ==konversi satuan== pada kalkulator resep agar pemilik bisa membandingkan penjualan dengan perkiraan biaya bahan.', 'Takaran resep dan inventaris memakai konversi satuan yang sama.'],
    ],
    outcome: 'Kasir bisa ==menyelesaikan penjualan secara offline==, dapur bisa mengikuti pesanan yang tersinkron, dan pemilik bisa melihat dampak biaya resep terhadap pendapatan.',
  },
  'voxqueue-tech': {
    category: 'Pemutar audio berbasis AI',
    highlight: '2.775 kata menjadi audio ==3 menit 40 detik==',
    object: 'Pemutar kaset portabel oranye dengan gulungan berputar',
    role: 'Engineer produk dan arsitek sistem',
    summary: 'Pemutar audio yang mengubah artikel tersimpan menjadi ==episode singkat== untuk menemani perjalanan.',
    chapters: [
      ['Daftar bacaan untuk perjalanan', 'Saya ingin artikel panjang bisa dinikmati dalam satu perjalanan. Pemutar menjaga ==episode yang sedang diputar== tetap berjalan saat pendengar melihat antrean atau membuka artikel lain.', 'Pustaka, antrean bacaan, dan pemutar berada dalam satu layar.'],
      ['Siapkan artikel untuk dibacakan', 'Saya memisahkan ekstraksi, penulisan ulang, narasi, dan mastering audio. Penulisan ulang membuang materi sponsor dan menghasilkan ==ringkasan lima poin==. Worker memakai FFmpeg untuk menyesuaikan volume mendekati −16 LUFS.', 'Episode yang dibagikan terbuka di pemutar mandiri.'],
      ['Simpan dari browser', 'Ekstensi mengirim artikel langsung dari browser. Mode opsional dapat memakai ==kunci penyedia milik pengguna== secara lokal.', 'Ekstensi browser menyediakan cara lain untuk menambah artikel.'],
    ],
    outcome: 'Dalam uji coba, artikel 2.775 kata menjadi episode 3 menit 40 detik. Rekaman akhir mencapai ==−16,38 LUFS== dan materi sponsor dilewati.',
  },
  'tumpu-biz-id': {
    category: 'Perangkat untuk usaha kecil',
    highlight: 'Satu konsep kasir untuk ==tiga jenis usaha==',
    object: 'Mesin cuci hijau mint dengan tabung berputar',
    role: 'Engineer produk',
    summary: 'Eksperimen untuk mengetahui ==usaha lokal== mana yang memerlukan sistem kasir khusus.',
    chapters: [
      ['Tiga jenis loket', 'Usaha laundry mencatat kantong pakaian, bengkel mencatat plat kendaraan, dan barbershop menghitung komisi. Saya membuat ==tiga versi== penawaran yang sama untuk melihat kebutuhan mana yang paling terbantu oleh aplikasi kasir.', 'Halaman utama memperkenalkan layanan melalui struk tercetak.'],
      ['Tunjukkan proses serah terima', 'Untuk laundry, saya menunjukkan contoh ==pembaruan lewat WhatsApp== saat cucian siap diambil. Tiap usaha mendapat contoh sesuai kegiatan sehari-harinya.', 'Halaman laundry memperlihatkan proses dari penyerahan cucian hingga pengambilan.'],
      ['Ukur minat', 'Saya menandai sumber kampanye dan menghubungkan daftar tunggu ke Google Sheets untuk ==membandingkan minat per jenis usaha== sebelum membangun tiga produk terpisah.', 'Formulir singkat mencatat minat mengikuti uji coba.'],
    ],
    outcome: 'Tiga landing page aktif mendukung ==rencana validasi 90 hari==, dengan target sepuluh peserta uji coba per jenis usaha.',
  },
  kanso: {
    category: 'Kanban untuk tim dan AI',
    highlight: '10 alat menghubungkan ==agen AI== ke papan',
    object: 'Papan Kanban dengan kartu tugas oranye yang bergerak',
    role: 'Engineer produk dan arsitek sistem',
    summary: 'Papan Kanban tempat tim dan agen AI berbagi ==jejak audit yang sama==.',
    chapters: [
      ['Satu riwayat pekerjaan', 'Saat beberapa agen coding bekerja bersamaan, percakapan sulit dipakai untuk melacak siapa yang mengubah tugas. Saya menyatukan aktivitas manusia dan agen dalam ==satu riwayat== yang mencatat asal setiap perubahan.', 'Papan menampilkan tugas dan status sprint dalam satu tempat.'],
      ['Antarmuka bersama', 'Saya menyediakan sepuluh alat melalui ==Model Context Protocol==. Agen bisa membaca papan dan memperbarui tugas sesuai aturan yang juga dipakai aplikasi web.', 'Panduan penyiapan menghubungkan agen ke papan.'],
      ['Tinjau sebelum menerapkan', 'Penyuntingan serentak membutuhkan nomor tugas yang konsisten. Saya memakai ==penguncian baris basis data== saat mengalokasikan nomor. Daftar tugas Markdown punya pratinjau agar perubahan bisa ditinjau sebelum sinkronisasi.', 'Pratinjau menampilkan perubahan daftar tugas sebelum diterapkan.'],
    ],
    outcome: 'Pengujian proyek meloloskan 66 tes otomatis dengan ==340 asersi==, mencakup pekerjaan dari antarmuka web dan MCP.',
  },
  'foundme-ai-id': {
    category: 'Kartu nama digital',
    highlight: 'Satu tautan kontak, ==sembilan desain kartu==',
    object: 'Tiga kartu nama nirsentuh yang membuka seperti kipas',
    role: 'Engineer produk dan penanggung jawab penguatan sistem',
    summary: 'Satu kartu digital untuk bertukar kontak dan ==membuat janji tindak lanjut== setelah bertemu.',
    chapters: [
      ['Setelah berkenalan', 'Staf penjualan bisa mengirim banyak lampiran setelah bertemu calon pelanggan. Saya menyatukan profil, kontak WhatsApp, dan pemesanan jadwal dalam satu tautan yang bisa dibuka lewat ==kode QR atau NFC==.', 'Satu profil yang dibagikan menggantikan beberapa lampiran terpisah.'],
      ['Kesan pertama yang berguna', 'Staf bisa mencoba sembilan tema kartu sebelum masuk. Mereka dapat ==mengimpor CV== untuk memulai profil dan mengekspor kartu yang sesuai untuk dicetak.', 'Galeri tema membantu staf membandingkan tata letak sebelum memilih.'],
      ['Cegah bentrok jadwal', 'Dua calon pelanggan bisa memilih slot yang sama dalam hitungan detik. Saya menggunakan ==penguncian basis data== saat pemesanan, membatasi kolom pada profil publik, dan menyeragamkan zona waktu tindak lanjut.', 'Calon pelanggan menemukan kontak dan tindakan yang tersedia dalam satu kartu.'],
    ],
    outcome: 'Seluruh ==117 tes integrasi API== lulus pada pengujian penguatan sistem. Lima pemeriksaan infrastruktur masih tercatat untuk diselesaikan sebelum peluncuran publik.',
  },
  'online-shop': {
    category: 'Showroom mobil listrik',
    highlight: 'Jelajahi ==tujuh model listrik==',
    object: 'Mobil listrik oranye dengan atap krem dan roda yang berputar',
    role: 'Engineer full-stack',
    summary: 'Showroom online untuk membandingkan mobil listrik, memperkirakan cicilan, dan ==menjadwalkan test drive==.',
    chapters: [
      ['Mulai dari satu model', 'Saya mengadaptasi toko online untuk dealer mobil listrik. Mobil unggulan menampilkan harga awal dan dua pilihan. Pembeli bisa memasukkan mobil ke keranjang atau ==menghubungi tenaga penjualan== terlebih dulu.', 'Showroom demo menampilkan mobil listrik tujuh kursi. Katalog memakai foto contoh.'],
      ['Bandingkan spesifikasi', 'Galeri dan harga tetap terlihat saat pengunjung berpindah antara performa, dimensi, ==baterai dan pengisian daya==, dan fitur. Mereka tetap berada di halaman produk yang sama.', 'Tab baterai menampilkan detail pengisian daya dan jarak tempuh di kolom kanan.'],
      ['Coba anggaran berbeda', 'Kalkulator memperbarui hasil ketika uang muka atau tenor berubah. ==Perkiraan cicilan bulanan== muncul di dekat kedua kontrol agar dampak perubahan mudah dilihat.', 'Demo memakai uang muka 30% dan tenor 48 bulan. Angka ini bersifat ilustratif.'],
    ],
    extras: [
      ['Katalog mobil', 'Tujuh kendaraan demo dapat disaring berdasarkan kategori, harga, dan penilaian.'],
      ['Permintaan test drive', 'Pengunjung bisa meminta test drive atau bertanya soal harga tanpa membuat pesanan.'],
    ],
    outcome: 'Demo menampilkan ==tujuh kendaraan== dalam satu katalog. Permintaan test drive tercatat terpisah dari pesanan agar tim penjualan bisa menindaklanjutinya dengan tepat.',
  },
  'dml-lms': {
    category: 'Pelatihan karyawan',
    highlight: 'Demo ==10 kursus== untuk tiga peran',
    object: 'Tumpukan buku pelatihan yang terbuka menjadi beberapa lapisan',
    role: 'Engineer full-stack',
    summary: 'Platform pelatihan yang menghubungkan tugas, latihan, dan ==bukti hasil belajar==.',
    chapters: [
      ['Pantau lebih dari status selesai', 'Catatan pelatihan sebelumnya tersebar di chat dan spreadsheet. Saya membuat ==ruang terpisah== untuk administrator, instruktur, dan karyawan agar masing-masing dapat melihat apa yang perlu ditindaklanjuti.', 'Administrator bisa meninjau kegiatan pelatihan dan kinerja kursus.'],
      ['Ukur kemajuan', 'Tes awal menetapkan titik pembanding. Karyawan bisa melanjutkan video dari ==detik terakhir ditonton==. Tes akhir baru terbuka sesudah modul selesai agar hasilnya bisa dibandingkan.', 'Instruktur bisa mengikuti kemajuan per modul.'],
      ['Tampilkan langkah berikutnya', 'Karyawan bisa melihat tenggat, menggunakan asisten belajar AI, dan mengunduh sertifikat. ==Single sign-on== dan impor data departemen membantu mengurangi duplikasi data karyawan.', 'Dasbor peserta menggabungkan tenggat dan alat belajar.'],
    ],
    outcome: 'Demo sepuluh kursus menguji siklus pelatihan untuk ==ketiga peran==. Kueri pelaporan berjalan di SQLite dan MySQL.',
  },
};

export const proyek = projects.map((project): Project => {
  const { chapters, extras, ...translation } = translations[project.slug];
  return {
    ...project,
    ...translation,
    chapters: project.chapters.map(([, , file], i) => {
      const [heading, text, caption] = chapters[i];
      return [heading, text, file, caption];
    }),
    extraScreens: project.extraScreens?.map(([file], i) => {
      const [heading, caption] = extras![i];
      return [file, heading, caption];
    }),
  };
});
