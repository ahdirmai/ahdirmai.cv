# VoxQueue.tech — AI Article-to-Audio Commute Player

> **Artikel panjang menjadi audio podcast: ekstrak, rewrite menjaga konteks, mastering ke -16 LUFS — dengar tanpa menatap layar.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Product Engineer & System Architect |
| **Tahun** | 2026 |
| **Stack** | Next.js 15 · Hono · BullMQ · Drizzle · PostgreSQL · Redis · FFmpeg · R2 |

![Web player VoxQueue tiga panel](./screenshots/04-web-library-player.webp)

## 1. Context
Pekerja menimbun puluhan artikel dan esai panjang tetapi kehabisan energi menatap layar; TTS biasa membacakan sponsor secara mentah, kaku saat code-switching ID/EN, dan gagal mengekstrak halaman berbayar.

## 2. Idea
Editor sekaligus narator audio pribadi dengan pipeline 4 tahap: Extract → Context-Preserving Rewrite + 5 poin TL;DR → Hybrid Neural TTS → Mastering <span class="hl hl--sora">-16 LUFS</span>. Mesin viral organik lewat tautan publik `/s/:slug`, plus mode <span class="hl hl--sora">BYOK Unlimited</span> lokal di Chrome Extension MV3.

## 3. Craft
- Monorepo Turborepo berisi 6 aplikasi: Landing ID/EN, Web Player PWA 3-panel dengan pemutar persisten, Admin invite-only, Hono API + SSE, BullMQ worker + FFmpeg 2-pass `loudnorm`, dan Chrome MV3 (`chrome.offscreen`).
- Proteksi anti-SSRF/DNS-rebinding; bucket R2 privat (presigned URL) terpisah dari CDN publik (auto cache-purge).

![Public share player](./screenshots/03-public-share-player.webp)

![Mode BYOK dan panduan Chrome Extension](./screenshots/06-chrome-extension-guide.webp)

## 4. Outcome
Live di produksi (`voxqueue.tech`, `app`, `api`, `admin`, audio CDN). Pilot artikel 2.775 kata menghasilkan podcast 3m 40d pada <span class="hl hl--sora">-16,38 LUFS</span> dengan 0% sponsor bocor, dan proyeksi gross margin 68-71%.
