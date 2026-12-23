# FoundMe — Offline Lead Capture untuk Field Sales

> **Satu kartu digital WhatsApp-first menjembatani pertemuan tatap muka menjadi siklus terukur: share → aksi prospek → insight → follow-up.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Product Engineer & Hardening Lead |
| **Tahun** | 2026 |
| **Stack** | Next.js 15 · Tailwind v4 · Express · Prisma · MySQL 8 · LLM CV import |

![Landing FoundMe dengan kartu digital flip-card](./screenshots/01-landing-hero.webp)

## 1. Context
Setelah bertemu prospek secara tatap muka, field sales masih mengirim 5-6 lampiran terpisah lewat chat, tidak punya data aksi prospek, dan sering bentrok jadwal follow-up.

## 2. Idea
Satu halaman kartu digital yang menjembatani offline menjadi terukur, dilengkapi kartu fisik QR/NFC, <span class="hl hl--kin">9 tema flip-card</span>, booking janji temu WIB anti double-book, embed widget ~10KB, dan onboarding otomatis dari CV berbasis AI.

## 3. Craft
- Galeri coba tema tanpa login; generator kartu cetak PNG/PDF; embed vanilla JS aman (iframe).
- Row-lock pada booking/plan, whitelist `PublicProfile`, analytics WIB UTC+7, proteksi timeout/concurrency AI CV import.
- Hardening menyeluruh: <span class="hl hl--kin">117/117 integration test</span> API lulus, 0 advisory audit dependency, 38 dari 43 temuan audit produksi terverifikasi lokal.

![Galeri 9 tema flip-card](./screenshots/02-themes-gallery.webp)

![Kartu digital tema Bento](./screenshots/06-digital-card-bayu-bento.webp)

## 4. Outcome
MVP Stage 0-10 selesai dengan seluruh test API hijau; 5 gate operasional infrastruktur didokumentasikan jujur sebelum go-live publik.
