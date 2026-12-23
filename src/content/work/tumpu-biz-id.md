# Tumpu.biz.id — Validasi Kasir Niche & Otomasi WhatsApp

> **Satu inti produk, tiga pintu (laundry, bengkel, barbershop), divalidasi pasar 90 hari — bukan kasir generik yang over-engineering.**

| Metadata | Detail |
| --- | --- |
| **Peran** | Product Engineer & Validator |
| **Tahun** | 2026 |
| **Stack** | Next.js 16 · TypeScript · Cloudflare Workers · Google Apps Script |

![Landing Tumpu.biz.id dengan ilustrasi nota thermal](./screenshots/01-landing-hero.webp)

## 1. Context
Pemilik laundry, bengkel, dan salon masih terjebak nota kertas dan chat WhatsApp manual: kasir umum tidak cocok dengan alur status cucian, riwayat servis per plat nomor, atau komisi kapster.

## 2. Idea
Menahan dorongan over-engineering dengan <span class="hl hl--matcha">validasi pasar 90 hari</span>: satu inti produk (70-80% kode bersama) diuji lewat tiga pintu niche (`/laundry`, `/bengkel`, `/barbershop`) plus atribusi kampanye `?src=&post=` untuk memilih niche pemenang yang paling siap membayar.

## 3. Craft
- Next.js 16 di atas <span class="hl hl--matcha">Cloudflare Workers</span> (`@opennextjs/cloudflare`), biaya infrastruktur nyaris nol.
- Desain editorial: nota thermal bergerigi plus simulasi pesan WhatsApp otomatis per kategori.
- Form waitlist terhubung Google Sheets via Apps Script webhook ber-secret; script build anti kebocoran env.

![Halaman niche laundry](./screenshots/03-niche-laundry.webp)

![Form kuota pilot gratis](./screenshots/06-waitlist-form.webp)

## 4. Outcome
<span class="hl hl--matcha">Live di tumpu.biz.id</span> dengan paket validasi lengkap: Project Brief, ADR subdomain, Social Media Playbook, dan kalender konten 4 minggu untuk menguji target 10 usaha pilot per niche.
