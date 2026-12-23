import type { Metadata } from 'next';
import fs from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { cacheLife } from 'next/cache';
import { Footer } from '@/components/Footer';
import { projects } from '@/data/site';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? { title: `${p.title} case study`, description: p.summary }
    : {};
}

// Pixel dimensions of every webp, so injected <img> tags never shift the layout.
async function readSizes(): Promise<Record<string, { width: number; height: number }>> {
  'use cache';
  cacheLife('max');
  return JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/work/sizes.json'), 'utf8'));
}

// The case study is the owner's own markdown: cached at build, images rewritten to public/.
async function caseBody(slug: string) {
  'use cache';
  cacheLife('max');
  const file = path.join(process.cwd(), 'src/content/work', `${slug}.md`);
  const md = await fs.readFile(file, 'utf8');
  // Strip the parts the page renders itself: title (h1), lead (blockquote), hero image.
  const body = md
    .replace(/^# .*$/m, '')
    .replace(/^> .*$/m, '')
    .replace(/^!\[.*$/m, '');
  const html = await marked.parse(body);
  const sizes = await readSizes();
  return String(html)
    .replaceAll('./screenshots/', `/work/${slug}/`)
    .replace(/<img src="([^"]+)"([^>]*)>/g, (m, src, rest) => {
      const s = sizes[src];
      const dims = s ? ` width="${s.width}" height="${s.height}"` : '';
      return `<span class="prose-fig"><img src="${src}"${rest}${dims} loading="lazy"></span>`;
    });
}

export default async function Work({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const body = await caseBody(slug);
  const coverSizes = await readSizes();
  return (
    <article className="case shell">
      <section>
        <div className="rail" aria-hidden="true" style={{ top: 'calc(var(--u) * 6)' }} data-parallax="0.06">
          <span>Index</span>
          <span className={`seal seal--${p.sealTone}`} data-seal data-intro>{p.index}</span>
        </div>
        <span className="mono">Case study / {p.year}</span>
        {/* Static, not split: the LCP frame paints at first paint. */}
        <h1 className="case__title">{p.title}</h1>
        {/* Static: this page's LCP candidate must paint at first paint. */}
        <p className="case__summary">{p.summary}</p>
        <dl className="case__specs" data-reveal="fade" data-delay="0.4">
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Role</dt><dd>Product engineer</dd></div>
          <div><dt>Stack</dt><dd>{p.stack}</dd></div>
        </dl>
        <figure className="case__hero" data-reveal="clip">
          {(() => {
            const s = coverSizes[p.cover.src];
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.cover.src} alt={p.cover.alt} width={s?.width ?? 1600} height={s?.height ?? 1000}
                loading="eager" style={{ width: '100%', height: 'auto' }} />
            );
          })()}
        </figure>
      </section>

      <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />

      <Link href={`/work/${next.slug}/`} className="case__next" data-cursor="Next">
        <span className="mono">Next</span>
        <span className="work-row__title">{next.title}</span>
      </Link>

      <Footer />
    </article>
  );
}
