// Content source: the owner's own portfolio folder (~/ridha-2026-portofolio).
// Case-study bodies live in src/content/work/<slug>.md and are rendered on the build.
// Home copy is kept to one line per project on purpose: the site stays quiet, the md speaks.
export type Project = {
  slug: string;
  index: string;
  title: string;
  year: number;
  status: string;          // real status from the owner's README
  summary: string;         // one line, English chrome
  stack: string;
  tint: string;            // pastel row tint on hover
  sealTone: 'sakura' | 'matcha' | 'sora' | 'kin' | 'sumi';
  cover: { src: string; alt: string };
};

export const site = {
  name: 'Ridha Fahmi Junaidi',
  role: 'Product engineer',
  coords: '03.5952 S / 114.7397 E', // Banjarmasin, printed like a plate mark
  copyrightYear: 2026, // static so the page prerenders; bump yearly
  url: 'https://ahdirmai.cv', // production URL: canonical, OG, sitemap
  description:
    'Product engineer in Banjarmasin. Seven shipped tools: offline-first POS, retail omnichannel, audio player, field-sales card, Kanban for agents, corporate LMS.',
  email: 'ridhofahmij225@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ahdirmai' },
    { label: 'ahdirmai.cv', href: 'https://ahdirmai.cv' },
  ],
  statement:
    'I build the parts that keep working when the Wi-Fi dies, the printer jams, or the agent needs to read the board. Trust lives in the unglamorous half of a product.',
  about:
    'Product engineer in Banjarmasin. Seven shipped tools across F&B, retail, field sales, audio, agent collaboration and corporate training, from a Turborepo POS monorepo to a Kanban board where AI agents are first-class citizens.',
  services: ['Product design', 'Full-stack build', 'Design systems', 'AI integration'],
};

export const projects: Project[] = [
  {
    slug: 'kassapos',
    index: '01',
    title: 'KassaPOS',
    year: 2026,
    status: 'Production ready',
    summary: 'Offline-first F&B POS with realtime kitchen sync and self-calculating recipe costs.',
    stack: 'Next.js 15 · Express · Prisma · MySQL · Redis · Socket.IO · Flutter',
    tint: '#f3c6cf',
    sealTone: 'sakura',
    cover: { src: '/work/kassapos/03-pos-cashier.webp', alt: 'KassaPOS cashier screen with one-tap ordering and modifiers' },
  },
  {
    slug: 'tumpu-biz-id',
    index: '02',
    title: 'Tumpu.biz.id',
    year: 2026,
    status: 'Live',
    summary: 'Niche cashier validation for laundry, bengkel and barbershops, with WhatsApp automation.',
    stack: 'Next.js 16 · TypeScript · Cloudflare Workers · Google Apps Script',
    tint: '#cddcc0',
    sealTone: 'matcha',
    cover: { src: '/work/tumpu-biz-id/01-landing-hero.webp', alt: 'Tumpu.biz.id landing page with thermal-note illustration' },
  },
  {
    slug: 'voxqueue-tech',
    index: '03',
    title: 'VoxQueue.tech',
    year: 2026,
    status: 'Live',
    summary: 'AI article-to-audio commute player: extract, rewrite, master to -16 LUFS, listen without reading.',
    stack: 'Next.js 15 · Hono · BullMQ · Drizzle · PostgreSQL · FFmpeg · R2',
    tint: '#c3d9ea',
    sealTone: 'sora',
    cover: { src: '/work/voxqueue-tech/04-web-library-player.webp', alt: 'VoxQueue web player with three-panel library layout' },
  },
  {
    slug: 'foundme-ai-id',
    index: '04',
    title: 'FoundMe',
    year: 2026,
    status: 'Hardened · 117/117',
    summary: 'Offline lead capture for field sales: one WhatsApp-first digital card, nine themes, measured follow-up.',
    stack: 'Next.js 15 · Tailwind v4 · Express · Prisma · MySQL 8 · LLM CV import',
    tint: '#e8c987',
    sealTone: 'kin',
    cover: { src: '/work/foundme-ai-id/01-landing-hero.webp', alt: 'FoundMe landing page with digital flip-card hero' },
  },
  {
    slug: 'kanso',
    index: '05',
    title: 'Kanso',
    year: 2026,
    status: '66 tests · 340 assertions',
    summary: 'A quiet Kanban board where the AI agent is a first-class citizen, through native MCP.',
    stack: 'Laravel 13 · Inertia 3 · Vue 3 · Tailwind 4 · MySQL 8 · Laravel MCP',
    tint: '#f3c6cf',
    sealTone: 'sumi',
    cover: { src: '/work/kanso/01-landing-hero.webp', alt: 'Kanso landing page, ink on paper with one vermilion accent' },
  },
  {
    slug: 'pos-custom',
    index: '06',
    title: 'POS Custom',
    year: 2026,
    status: 'Herd + MySQL',
    summary: 'Omnichannel retail POS: physical cashier, customer storefront, receivables and PPh 23 reports in one Laravel app.',
    stack: 'Laravel 12 · Inertia · React · Tailwind · DomPDF · Picqer Barcode',
    tint: '#cddcc0',
    sealTone: 'matcha',
    cover: { src: '/work/pos-custom/04-pos-cashier.webp', alt: 'POS Custom omnichannel cashier screen' },
  },
  {
    slug: 'dml-lms',
    index: '07',
    title: 'DML LMS',
    year: 2026,
    status: 'Herd + SQLite/MySQL',
    summary: 'Corporate LMS: pre/post-test gates, due dates, leaderboard, AI assistant and SSO sync for employee training.',
    stack: 'Laravel 12 · Blade + Alpine.js · Tailwind · Firebase JWT SSO · Laravel Excel',
    tint: '#c3d9ea',
    sealTone: 'sora',
    cover: { src: '/work/dml-lms/02-admin-dashboard.webp', alt: 'DML LMS admin dashboard with training analytics' },
  },
];
