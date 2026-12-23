import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Peek } from '@/components/Peek';
import { projects, site } from '@/data/site';

export default function Home() {
  return (
    <>
      <section className="hero shell" id="top">
        {/* Static, not split: this is the LCP frame. The poster works at first paint. */}
        <h1 className="hero__name">
          Ridha<br />Fahmi <span className="hl hl--sakura">Junaidi</span>
        </h1>
        <div className="hero__meta">
          <p className="hero__role">
            Product engineer. Seven shipped tools, from an offline-first POS to a Kanban board for humans and AI agents.
          </p>
          <p className="mono">Scroll to open the sheet</p>
        </div>
      </section>

      <section id="work" className="section section--airy shell">
        <div className="section__head">
          <h2 className="section__title" data-split="lines">Selected work</h2>
          <span className="mono">07 entries</span>
        </div>
        <div className="work-list">
          {projects.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}/`} className="work-row" data-slug={p.slug}
              data-reveal="fade" data-delay={String(i * 0.06)}
              style={{ '--tint': `${p.tint}33` } as CSSProperties}>
              <span>
                <span className="work-row__title" style={{ display: 'block' }}>{p.title}</span>
                <span className="work-row__desc" style={{ display: 'block' }}>{p.summary}</span>
              </span>
              <span className="work-row__meta">
                <span className="mono">{p.year}</span>
                <span className="mono">{p.status}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell statement">
        <p data-split="lines">
          {site.statement}
        </p>
      </section>

      <section id="about" className="section shell">
        <div className="section__head">
          <h2 className="section__title" data-split="lines">About</h2>
          <span className="mono">01 entry</span>
        </div>
        <div className="grid12">
          <figure className="portrait" data-reveal="fade" role="img"
            aria-label="Portrait placeholder: a pastel plate with the monogram RF, waiting for the real photo">
            <span className="portrait__kanji" aria-hidden="true">RF</span>
            <span className="mono portrait__note">Portrait placeholder / foto menyusul</span>
          </figure>
          <div className="about__text">
            <p data-split="lines">{site.about}</p>
          </div>
          <div className="about__card" data-reveal="up">
            <dl>
              <dt>Services</dt><dd>{site.services.join(', ')}</dd>
              <dt>Base</dt><dd>Banjarmasin, South Kalimantan</dd>
              <dt>Status</dt><dd>Open for selected projects</dd>
              <dt>Reply</dt><dd>Within two working days</dd>
            </dl>
          </div>
        </div>
      </section>

      <Footer />
      <Peek />
    </>
  );
}
