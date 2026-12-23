import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 — This sheet has no such page',
  description: 'The page you were looking for was moved, renamed, or never drawn. Head back to the sheet.',
};

import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="notfound shell">
      <div className="notfound__frame">
        <span className="seal seal--sumi" data-seal style={{ justifySelf: 'start' }}>?</span>
        <span className="mono">404 / missing</span>
        <h1 className="notfound__title">This sheet has no such page</h1>
        <p>The page you were looking for was moved, renamed, or never drawn.</p>
        <p>
          <Link href="/" className="draw-underline">
            Back to the file<span className="btn__arrow" aria-hidden="true">&nbsp;&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
