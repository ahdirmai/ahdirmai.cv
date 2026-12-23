# DML LMS — Corporate Learning Management System

> **Pusat pelatihan karyawan: gerbang Pre/Post-Test, due date, leaderboard, AI Learning Assistant, sertifikat PDF, dan sinkronisasi user SSO/HRIS.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Full-Stack Engineer (Laravel Enterprise App) |
| **Tahun** | 2026 |
| **Stack** | Laravel 12 · Blade + Alpine.js · Tailwind · Spatie Permission · Firebase JWT SSO · Laravel Excel · DomPDF |

![Admin dashboard DML LMS](./screenshots/02-admin-dashboard.webp)

## 1. Context
Pelatihan karyawan berhenti di grup WhatsApp dan spreadsheet: tidak ada bukti pemahaman dari Pre-Test ke Post-Test, tingkat penyelesaian rendah tanpa tenggat, akun employees duplikat manual, dan rekap nilai audit memakan waktu.

## 2. Idea
Menyeimbangkan disiplin kontrol organisasi (Admin & Instructor) dengan pengalaman belajar yang ringan (Student): modul dengan <span class="hl hl--sora">Pre-Test wajib</span>, Post-Test terkunci sampai progres tuntas, due date per enrollment, sertifikat PDF otomatis, serta <span class="hl hl--sora">AI Learning Assistant</span> berdampingan podium leaderboard.

## 3. Craft
- Tiga portal terpisah: Admin (analitik, ekspor Excel, log aktivitas), Instructor (kurikulum, bank soal, penugasan siswa), Student (progres, leaderboard, filter kelas).
- <span class="hl hl--sora">SSO JWT</span> sekali pakai (`used_sso_tokens`) dan panel impor user dari sistem internal per departemen.
- Pelacakan `last_watched_second`, RBAC multi-role, audit log lengkap dengan IP dan stempel waktu.

![Breakdown progres per modul](./screenshots/04-course-progress-analytics.webp)

![Dashboard karyawan dengan leaderboard dan AI assistant](./screenshots/08-student-dashboard.webp)

## 4. Outcome
Satu siklus learning management end-to-end dalam Laravel 12: MySQL produksi maupun SQLite lokal (perbaikan agregasi `strftime`/`DATE_FORMAT`), plus `LmsDemoSeeder` 10 kursus lengkap sehingga alur Admin, Instructor, dan Student bisa diuji nyata.
