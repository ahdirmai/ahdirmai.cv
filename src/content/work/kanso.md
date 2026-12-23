# Kanso — Kanban Board untuk Manusia & AI Agent

> **Papan Kanban yang hening dan transaksional, tempat AI agent menjadi warga negara setara lewat MCP native.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Product Engineer & System Architect |
| **Tahun** | 2026 |
| **Stack** | Laravel 13 · Inertia 3 · Vue 3 · Tailwind 4 · MySQL 8 · Laravel MCP |

![Landing Kanso dengan estetika ink on paper](./screenshots/01-landing-hero.webp)

## 1. Context
Tim kecil mendelegasikan tugas paralel ke coding agent, tetapi issue tracker konvensional memperlakukan agent sebagai tempelan: status kerja, riwayat perubahan, dan kendala kehilangan jejak atribusi.

## 2. Idea
Papan dua arah di mana aksi manusia (`web`) dan agent (`mcp`) tercatat di papan, history field, dan audit trail yang sama; per-user bearer token; alokasi kunci issue dengan row-lock `SELECT … FOR UPDATE`.

## 3. Craft
- Laravel 13 + Inertia 3 + Vue 3 dengan estetika editorial ink on paper dan satu aksen vermilion.
- <span class="hl hl--kin">10 tool MCP</span> (streamable HTTP) dan bahasa filter kueri (`status = todo AND type = bug`).
- Sync Task List Markdown non-destruktif: diff ditampilkan sebelum diterapkan.

![Kanban board dan sprint](./screenshots/05-kanban-board.webp)

![Panduan MCP copy-to-agent](./screenshots/03-docs-agents-mcp.webp)

## 4. Outcome
Diverifikasi penuh oleh <span class="hl hl--kin">66 test otomatis / 340 assertions</span> yang lulus seluruhnya, lengkap dengan panduan Copy-to-agent `.mcp.json` dan kemasan container tunggal siap deploy di balik Cloudflare.
