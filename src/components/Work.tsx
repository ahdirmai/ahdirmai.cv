'use client';

import { publicPath } from '@/data/public-path';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Model } from '@/objects/studio';
import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from './Icons';
import { KeyText } from './KeyText';
import { ObjectPoster } from './ObjectPoster';
import { localePath, type Locale } from '@/data/locale';

type Preview = {
  title: string;
  category: string;
  highlight: string;
  cover: string;
  slug: string;
  model: Model;
  tint: string;
};
export function Work({ items, locale }: { items: Preview[]; locale: Locale }) {
  const id = locale === 'id';
  const gridLabel = id ? 'Tampilan kisi' : 'Grid view';
  const screenLabel = id ? 'Tampilan tangkapan layar' : 'Screenshot view';
  const listLabel = id ? 'Tampilan daftar' : 'List view';
  const [view, setView] = useState<'grid' | 'screens' | 'list'>('grid');
  const grid = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const element = grid.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!element || view !== 'grid' || connection?.saveData || typeof OffscreenCanvas === 'undefined')
      return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let visible = false;
    let loading = false;
    let release: (() => void) | undefined;
    function update() {
      if (motion.matches) {
        release?.();
        release = undefined;
        return;
      }
      if (!visible || loading || release) return;
      loading = true;
      import('@/objects/gallery')
        .then(({ mountGallery }) => {
          if (!disposed && visible && !motion.matches) release = mountGallery(element!);
        })
        .catch(() => {
          /* The static product images remain fully usable. */
        })
        .finally(() => { loading = false; });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { rootMargin: '120px 0px' });
    observer.observe(element);
    motion.addEventListener('change', update);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener('change', update);
      release?.();
    };
  }, [view]);
  return (
    <section className="work shell" id="work">
      <div className="work-heading">
        <h2>
          {id ? 'Proyek pilihan' : 'Selected work'}<sup>({String(items.length).padStart(2, '0')})</sup>
        </h2>
        <div className="view-switch" role="group" aria-label={id ? 'Tata letak proyek' : 'Project layout'}>
          <button
            type="button"
            aria-label={gridLabel}
            title={gridLabel}
            aria-pressed={view === 'grid'}
            onClick={() => setView('grid')}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              {[1, 10].map((x) =>
                [1, 10].map((y) => <rect x={x} y={y} width="7" height="7" rx="1.3" key={x + '-' + y} />),
              )}
            </svg>
          </button>
          <button
            type="button"
            aria-label={screenLabel}
            title={screenLabel}
            aria-pressed={view === 'screens'}
            onClick={() => setView('screens')}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2.5" />
              <path d="M2 9h20M5 6.5h1.5M8 6.5h1.5" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={listLabel}
            title={listLabel}
            aria-pressed={view === 'list'}
            onClick={() => setView('list')}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M1 4h17M1 9.5h17M1 15h17" />
            </svg>
          </button>
        </div>
      </div>
      <ul ref={grid} className={view === 'screens' ? 'projects grid screens' : 'projects ' + view}>
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={localePath(locale, '/work/' + p.slug)} className="work-link" prefetch={false}>
              <div className="project-art" style={{ '--tint': p.tint } as CSSProperties}>
                <div className="miniature" data-model={view === 'grid' ? p.model : undefined}>
                  {view === 'screens' ? (
                    <Image src={publicPath(p.cover)} alt="" width={1200} height={750} unoptimized />
                  ) : (
                    <ObjectPoster model={p.model}
                      sizes="(max-width: 760px) 68vw, (max-width: 1450px) 36vw, 500px" />
                  )}
                </div>
              </div>
              <div className="project-copy">
                <h3>{p.title}</h3>
                <p>{view === 'list' ? p.category : <KeyText>{p.highlight}</KeyText>}</p>
              </div>
              {view === 'list' && (
                <span className="project-result">
                  <KeyText>{p.highlight}</KeyText>
                </span>
              )}
              <span className="round">
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
