import type { Model } from '@/objects/studio';

export const site = {
  name: 'Ridha Fahmi Junaidi',
  role: 'Software Engineer',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ahdirmai.cv',
  email: 'ridhofahmij225@gmail.com',
  github: 'https://github.com/ahdirmai',
  description:
    'I build software, AI tools and automation from Banjarmasin, Indonesia. Explore nine projects and how I built them.',
};

export const experience = [
  {
    title: 'Junior ==SAP ABAP== Fiori Officer',
    company: 'PT Jhonlin Group',
    date: 'Aug 2026 – Present',
    detail:
      'I build ABAP services and ==CDS views== for SAP Fiori apps, and develop reporting dashboards in SAP Analytics Cloud for energy and logistics teams.',
  },
  {
    title: '==AI Implementation== Lead',
    company: 'OCB Group',
    date: 'Apr – Jul 2026',
    detail:
      'I integrated AI agents into internal workflows, tuned inventory queries across stores and ==automated attendance== and KPI reports.',
  },
  {
    title: '==Web Developer==',
    company: 'Digitaliz, Yayasan Hasnur Centre',
    date: 'Jan 2023 – Feb 2026',
    detail:
      'I led delivery of the first five modules of hulutalent.id and improved ==API response times== by revisiting database queries and backend logic.',
  },
  {
    title: '==Web Developer== Intern',
    company: 'Digitaliz, Yayasan Hasnur Centre',
    date: 'Aug – Dec 2022',
    detail:
      'I built ==FilesGI==, a file management system for Guru Inovatif, from the database schema through the web interface.',
  },
];

type Project = {
  slug: string;
  title: string;
  category: string;
  highlight: string;
  model: Model;
  object: string;
  tint: string;
  role: string;
  stack: string;
  summary: string;
  outcome: string;
  website?: string;
  extraScreens?: [file: string, heading: string, caption: string][];
  chapters: [string, string, string, string][];
};

// Descriptions and evidence come from the project notes under src/content/work.
export const projects: Project[] = [
  {
    slug: 'tatap',
    title: 'TATAP',
    category: 'School attendance',
    highlight: 'From the ==school gate== to each lesson',
    model: 'kiosk',
    object: 'An illustrated TATAP attendance kiosk with a moving scan line',
    tint: '#dde9d3',
    role: 'Full-stack development',
    stack: 'Laravel, React, Inertia, PostgreSQL, pgvector, Rust',
    summary:
      'A student can arrive at school and still ==miss a class==. TATAP gives staff a way to spot that gap.',
    extraScreens: [
      [
        '04-landing',
        'Introducing TATAP',
        'The public site introduces school attendance and parent updates.',
      ],
      [
        '05-showcase',
        'From gate to parent',
        'An illustration on the marketing site shows an example kiosk scan and a parent notification.',
      ],
    ],
    chapters: [
      [
        'Start with the school day',
        'School leaders need to see what changed this morning. I separated attendance, late arrivals and missed lessons, then placed the ==weekly trend== next to the breakdown by grade. Staff can start with the school and narrow the question to one group.',
        '01-dashboard',
        'The demo school shows seven of eight students present. All records are synthetic.',
      ],
      [
        'Follow an arrival',
        'A gate scan records a time, a direction and a method. I put late arrivals that still need an explanation beside the live log. During an outage the kiosk ==queues supported events== in IndexedDB for later sync. Dynamic QR check-in needs a connection.',
        '02-gate',
        'The gate monitor separates recent scans from late arrivals awaiting a reason.',
      ],
      [
        'Explain the warning',
        'An alert alone gives a homeroom teacher little to act on. I put each trigger beside its ==semester threshold== so a teacher can see whether an absence, repeated lateness or a missed lesson needs a conversation.',
        '03-early-warning',
        'The two flagged students in this demo both crossed the points threshold.',
      ],
    ],
    outcome:
      'In the local demo, staff could trace a daily attendance count to ==individual gate events== and review two flagged records. The walkthrough uses sample data throughout.',
  },
  {
    slug: 'ugc-lock',
    title: 'UGC Lock',
    category: 'Creator publishing',
    highlight: 'Trace ==downloads== back to a post',
    model: 'padlock',
    object: 'A yellow UGC Lock padlock with a pivoting metal shackle',
    tint: '#ece6d8',
    role: 'Full-stack development',
    stack: 'Next.js, React, TypeScript, Express, MySQL',
    summary:
      'One kit can appear in several social posts. UGC Lock shows creators ==which post led to a download==.',
    extraScreens: [
      ['04-themes', 'Theme gallery', 'The theme gallery compares layouts using the same example kit.'],
      [
        '05-landing',
        'Introducing UGC Lock',
        'The public site demonstrates the visitor experience with a sample drop.',
      ],
    ],
    chapters: [
      [
        'Build a drop once',
        'I put the editor and ==live preview== side by side. Creators can add a file, write a Markdown guide and map the posts that announce it. Nine layouts share that content, so trying a different theme keeps the work intact.',
        '01-editor',
        'The creator edits Frame Study Kit while previewing the Noir layout.',
      ],
      [
        'Show what’s inside',
        'Before visitors take any action, they can inspect the file list. They then paste the source post, click Follow and open the kit. The app ==records a click==. It cannot confirm that someone followed the creator on X or Threads.',
        '02-reference',
        'The public page pairs the file contents with the three steps to access the kit.',
      ],
      [
        'Count each step',
        'I kept page views, matched links, follow clicks, unlocks and ==completed downloads== separate. A creator can compare these events by drop or by post and see where the path to the file breaks down.',
        '03-funnel',
        'A local test recorded two views and one download. These are event counts, not unique visitors.',
      ],
    ],
    outcome:
      'I published a sample kit locally and followed it through to a completed download. The funnel linked that download to its ==source post==. All counts shown here come from that test.',
  },
  {
    slug: 'kassapos',
    title: 'KassaPOS',
    category: 'Offline-first point of sale',
    highlight: 'Café orders keep moving ==offline==',
    model: 'printer',
    object: 'A thermal printer feeding out a café receipt',
    tint: '#e0e9df',
    role: 'Full-stack engineer and system architect',
    stack: 'Next.js, Express, MySQL, IndexedDB, Socket.IO',
    summary: 'A café checkout that keeps taking cash orders when the ==Wi-Fi drops==.',
    chapters: [
      [
        'An order can’t wait for Wi-Fi',
        'At a busy counter, a cashier needs to change a drink, take payment and move to the next customer. I made the register save each offline transaction in IndexedDB with a ==unique local ID==. When the connection returns, retrying the sync won’t create another sale.',
        '03-pos-cashier',
        'The cashier can adjust a drink and take payment from one screen.',
      ],
      [
        'From counter to kitchen',
        'I split the kitchen display into ==three stations==. Socket.IO sends order updates to each station, so the team can follow a ticket from the queue through preparation.',
        '04-kds-kanban',
        'The kitchen display groups live orders by station and preparation state.',
      ],
      [
        'What each cup costs',
        'A café buys milk by the litre and sells it by the drink. I added ==unit conversions== to the recipe calculator so owners can compare sales with estimated ingredient costs.',
        '07-admin-stock-bom',
        'Recipe quantities and inventory share the same unit conversions.',
      ],
    ],
    outcome:
      'Cashiers can ==finish an offline sale==, the kitchen can track orders as they sync, and owners can see how recipe costs affect revenue.',
  },
  {
    slug: 'voxqueue-tech',
    title: 'VoxQueue',
    category: 'AI audio player',
    highlight: '2,775 words became ==3m 40s== of audio',
    model: 'player',
    object: 'An orange portable cassette player with turning reels',
    tint: '#f4e2d3',
    role: 'Product engineer and system architect',
    stack: 'Next.js, Hono, BullMQ, PostgreSQL, FFmpeg',
    website: 'https://voxqueue.tech',
    summary: 'An audio player that turns saved articles into ==short episodes== for the commute.',
    chapters: [
      [
        'A reading list for the road',
        'I wanted long articles to fit into a commute. The player keeps the ==current episode== running while the listener browses the queue or opens another article.',
        '04-web-library-player',
        'The library, reading queue and persistent player share one screen.',
      ],
      [
        'Preparing a piece for speech',
        'I separated extraction, rewriting, narration and audio mastering into four stages. The rewrite removes sponsor copy and produces a ==five-point summary==. A background worker uses FFmpeg to bring episodes close to −16 LUFS.',
        '03-public-share-player',
        'A shared episode opens in a standalone player.',
      ],
      [
        'Saving from the browser',
        'The extension lets a reader send an article straight from the browser. An optional mode uses the reader’s ==own provider key== locally.',
        '06-chrome-extension-guide',
        'The browser extension offers an alternative way to add articles.',
      ],
    ],
    outcome:
      'In a pilot, a 2,775-word article became a 3 minute 40 second episode. The final recording measured ==−16.38 LUFS== and omitted the sponsor copy.',
  },
  {
    slug: 'tumpu-biz-id',
    title: 'Tumpu',
    category: 'Small business tools',
    highlight: 'One checkout concept for ==three trades==',
    model: 'washer',
    object: 'A mint washing machine with a turning drum',
    tint: '#d6e5eb',
    role: 'Product engineer',
    stack: 'Next.js, TypeScript, Cloudflare Workers, Google Apps Script',
    website: 'https://tumpu.biz.id',
    summary: 'A way to test which ==local businesses== need a more specialized checkout.',
    chapters: [
      [
        'Three kinds of counter',
        'Laundry owners track bags of clothes. Mechanics track license plates. Barbershops track commissions. I built ==three versions== of the same pitch to learn where a small point-of-sale product could help most.',
        '01-landing-hero',
        'The main page introduces the service through a printed receipt.',
      ],
      [
        'Show the handoff',
        'For laundry shops, I demonstrated how a customer could receive a ==WhatsApp update== when an order is ready. Each business sees an example from its own routine.',
        '03-niche-laundry',
        'The laundry page shows the journey from drop-off to pickup.',
      ],
      [
        'Test the demand',
        'I tagged the source of each campaign and connected the waitlist to Google Sheets. That makes it possible to ==compare interest by trade== before building three separate products.',
        '06-waitlist-form',
        'A short signup form records interest in the pilot.',
      ],
    ],
    outcome:
      'Three live landing pages support a ==90-day validation plan==. The target is ten pilot businesses per trade.',
  },
  {
    slug: 'kanso',
    title: 'Kanso',
    category: 'Kanban for people and AI',
    highlight: '10 tools connect ==AI agents== to the board',
    model: 'board',
    object: 'A Kanban board with a moving orange task',
    tint: '#e6e3f0',
    role: 'Product engineer and system architect',
    stack: 'Laravel, Inertia, Vue, MySQL, MCP',
    summary: 'A Kanban board where teammates and AI agents leave the ==same audit trail==.',
    chapters: [
      [
        'One record of the work',
        'When several coding agents work in parallel, a chat transcript makes it hard to see who changed a task. I put human and agent activity in ==one history== with a source for each change.',
        '05-kanban-board',
        'The board shows issues and sprint status in one place.',
      ],
      [
        'A shared interface',
        'I exposed ten tools through the ==Model Context Protocol==. An agent can query the board and update an issue through the same product rules as the web app.',
        '03-docs-agents-mcp',
        'The setup guide connects an agent to the board.',
      ],
      [
        'Review before writing',
        'Concurrent edits need predictable issue numbers. I used ==database row locks== when allocating them. For Markdown task lists, a preview makes the proposed changes visible before syncing.',
        '08-task-list-sync',
        'The task list preview lets a teammate review changes before applying them.',
      ],
    ],
    outcome:
      'The project’s test run passed 66 automated tests with ==340 assertions==, covering a board that accepts work from both the web interface and MCP.',
  },
  {
    slug: 'foundme-ai-id',
    title: 'FoundMe',
    category: 'Digital business cards',
    highlight: 'One contact link, ==nine card designs==',
    model: 'cards',
    object: 'A fan of three contactless business cards',
    tint: '#e5e8fa',
    role: 'Product engineer and hardening lead',
    stack: 'Next.js, Express, Prisma, MySQL',
    summary:
      'A single digital card for exchanging details and ==booking a follow-up== after meeting in person.',
    chapters: [
      [
        'After the handshake',
        'A field sales rep might send five attachments to one prospect after a meeting. I brought the profile, WhatsApp contact and appointment booking into one link, accessible by ==QR code or NFC==.',
        '01-landing-hero',
        'A shared profile replaces a string of separate attachments.',
      ],
      [
        'A useful first impression',
        'I designed a gallery where reps can try nine card themes before signing in. They can ==import a CV== to start a profile and export a matching card for print.',
        '02-themes-gallery',
        'The theme gallery lets a rep compare layouts before choosing.',
      ],
      [
        'Protect the appointment',
        'Two prospects can choose the same slot seconds apart. I used ==database locks== for booking, limited the fields sent to public profiles and tracked follow-ups in the same time zone.',
        '06-digital-card-bayu-bento',
        'The prospect can find contact details and actions on one card.',
      ],
    ],
    outcome:
      'All ==117 API integration tests== passed in the project’s hardening run. Five infrastructure checks remained documented ahead of the public launch.',
  },
  {
    slug: 'online-shop',
    title: 'Online Shop',
    category: 'Electric vehicle showroom',
    highlight: 'Explore ==seven electric models==',
    model: 'showroom',
    object: 'An orange electric car with a cream roof and rolling wheels',
    tint: '#d6e5e8',
    role: 'Full-stack engineer',
    stack: 'Laravel, Inertia, React, Tailwind CSS, SQLite',
    summary:
      'An online showroom where drivers can compare electric cars, estimate payments and ==book a test drive==.',
    chapters: [
      [
        'Start with one model',
        'I adapted a retail storefront for an EV dealer. The featured car shows a starting price and two paths forward. A shopper can put the car in the cart or ==talk to a salesperson== before making a decision.',
        '01-showroom',
        'The demo showroom features a seven-seat electric car. The catalog uses sample photographs.',
      ],
      [
        'Compare the details',
        'I kept the gallery and price visible while shoppers switch between performance, dimensions, ==battery and charging==, and features. They can check a detail without losing their place or reopening the product.',
        '03-specifications',
        'Selecting the battery tab brings the charging and range details into the right column.',
      ],
      [
        'Try a different budget',
        'The payment calculator updates as the shopper changes the down payment or term. I kept the ==monthly estimate== beside both controls, so it’s easy to see how a change affects the example payment.',
        '04-installments',
        'The demo shows a 30% down payment and a 48-month term. The figures are illustrative.',
      ],
    ],
    extraScreens: [
      [
        '02-catalog',
        'Vehicle catalog',
        'Seven demo vehicles can be filtered by category, price and rating.',
      ],
      [
        '05-test-drive',
        'Test drive request',
        'Shoppers can request a test drive or ask about pricing without placing an order.',
      ],
    ],
    outcome:
      'The demo brings ==seven vehicles== into one catalog. Test drive requests stay separate from orders, so sales staff can follow up without treating an enquiry as a purchase.',
  },
  {
    slug: 'dml-lms',
    title: 'DML LMS',
    category: 'Employee learning',
    highlight: 'A ==10-course demo== for three roles',
    model: 'books',
    object: 'A stack of training books opening into separate layers',
    tint: '#f0e5d7',
    role: 'Full-stack engineer',
    stack: 'Laravel, Blade, Alpine.js, JWT SSO, Laravel Excel',
    summary: 'A training platform that connects assignments, practice and ==evidence of learning==.',
    chapters: [
      [
        'Beyond a completion list',
        'Training records lived in chats and spreadsheets. I built ==separate spaces== for administrators, instructors and employees so each role can see what needs attention.',
        '02-admin-dashboard',
        'Administrators can review training activity and course performance.',
      ],
      [
        'Measure progress',
        'A pre-test establishes a starting point. Employees can resume a lesson at their ==last watched second==. The post-test unlocks after they finish the module, making the comparison meaningful.',
        '04-course-progress-analytics',
        'Instructors can follow progress by module.',
      ],
      [
        'Keep the next step visible',
        'Employees can see deadlines, use an AI study assistant and download a certificate. ==Single sign-on== and department imports reduce duplicate employee records.',
        '08-student-dashboard',
        'The learner dashboard combines due dates and study tools.',
      ],
    ],
    outcome:
      'A ten-course demo exercises the full training cycle across ==all three roles==. The reporting queries run on both SQLite and MySQL.',
  },
];

export function projectPath(slug: string) {
  return '/work/' + slug;
}
