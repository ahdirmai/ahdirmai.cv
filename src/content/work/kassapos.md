# KassaPOS — Ekosistem Point of Sale F&B Multi-Tenant

> **Kasir cafe yang tetap jalan saat Wi-Fi mati, dapur sinkron realtime, dan HPP per resep menghitung dirinya sendiri.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Full-Stack Product Engineer & System Architect |
| **Tahun** | 2026 |
| **Stack** | Turborepo · Next.js 15 · Express · Prisma · MySQL 8 · Redis · Socket.IO · Dexie · Flutter |

![Layar kasir KassaPOS dengan one-tap ordering dan modifier](./screenshots/03-pos-cashier.webp)

## 1. Context
Di jam sibuk cafe, tiga friksi diam-diam menggerus omzet: input pesanan bermodifier yang lambat, ketergantungan total pada Wi-Fi outlet, dan bon dapur kertas yang membuat HPP selalu tertinggal dari penjualan.

## 2. Idea
Satu monorepo Turborepo memisahkan <span class="hl hl--sakura">Tenant POS</span> dari Platform Back Office, dengan mode <span class="hl hl--sakura">Offline-First PWA</span> (Dexie/IndexedDB) supaya transaksi tidak menunggu sinyal, KDS realtime via Socket.IO, dan konversi satuan BOM otomatis (kg/liter/box → gram/ml/pcs).

## 3. Craft
- Layar kasir 1-tap dengan modifier custom; void/refund lewat PIN approval (RBAC dinamis).
- KDS Kanban tiga stasiun realtime; transaksi offline tersimpan sebagai `OFF-xxxxxx` lalu auto-sync idempotent.
- Kalkulator HPP lintas satuan dan dashboard owner: omzet vs estimasi HPP realtime.
- Digital Menu Pro SSR (`/p/[slug]`) ramah SEO, plus Marketing Hub dengan Carousel Studio 69 slide.

![Kitchen Display System Kanban realtime tiga stasiun](./screenshots/04-kds-kanban.webp)

![Stok bahan, resep BOM, dan konversi satuan](./screenshots/07-admin-stock-bom.webp)

![Digital Menu Pro publik dengan SEO terstruktur](./screenshots/02-digital-menu-pro.webp)

## 4. Outcome
Fondasi SaaS POS end-to-end yang siap produksi: transaksi tunai bertahan tanpa internet, kontrol multi-tenant terpadu untuk tim platform, dan transparansi omzet versus HPP bagi owner.
