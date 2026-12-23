'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import { ScreenViewer, type Shot } from './Screen';
import { KeyText } from './KeyText';
import type { Locale } from '@/data/locale';

export type Chapter = Shot & { text: string };

export function Walkthrough({
  locale,
  chapters,
  extras,
  slug,
}: {
  locale: Locale;
  chapters: Chapter[];
  extras: Shot[];
  slug: string;
}) {
  const id = locale === 'id';
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(0);
  const shots = [...chapters, ...extras];

  useEffect(() => {
    const region = root.current!;
    const rows = Array.from(region.querySelectorAll<HTMLElement>('.chapter'));
    const controls = region.querySelector<HTMLElement>('.story-controls')!;
    let frame = 0;
    function measure() {
      frame = 0;
      const threshold = Math.min((innerHeight + controls.offsetHeight) / 2, innerHeight * 0.53);
      let current = 0;
      rows.forEach((row, index) => {
        const bounds = row.getBoundingClientRect();
        if (bounds.top <= threshold) current = index;
      });
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    region.dataset.enhanced = 'true';
    const viewport = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true });
        schedule();
      } else window.removeEventListener('scroll', schedule);
    });
    const dimensions = new ResizeObserver(schedule);
    dimensions.observe(region);
    viewport.observe(region);
    window.addEventListener('resize', schedule);
    measure();
    return () => {
      viewport.disconnect();
      dimensions.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      delete region.dataset.enhanced;
    };
  }, []);

  function view(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }

  return (
    <div id={slug + '-walkthrough'} className="walkthrough" ref={root}>
      <div className="story-heading">
        <h2>{id ? 'Di balik produk' : 'Inside the product'}</h2>
        <button type="button" className="show-gallery" onClick={() => view(active)}>
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect x="6" y="3" width="15" height="15" rx="3" />
            <path d="M3 6v12c0 2 1 3 3 3h12M6 14l4-4 4 4 3-3 4 4" />
            <circle cx="16" cy="7.5" r="1" />
          </svg>
          {id ? `Lihat ${shots.length} tangkapan layar` : `View ${shots.length} screens`}
        </button>
      </div>
      <nav className="story-controls" aria-label={id ? 'Bagian panduan' : 'Walkthrough sections'}>
        {chapters.map((chapter, i) => (
          <a
            key={chapter.src}
            href={'#' + slug + '-chapter-' + (i + 1)}
            aria-current={i === active ? 'step' : undefined}
          >
            <span>{String(i + 1).padStart(2, '0')}</span> <span>{chapter.heading}</span>
          </a>
        ))}
      </nav>
      <div className="story">
        {chapters.map((chapter, i) => (
          <Fragment key={chapter.src}>
            <section
              id={slug + '-chapter-' + (i + 1)}
              className="chapter"
              aria-labelledby={slug + '-heading-' + (i + 1)}
              data-current={active === i}
            >
              <div>
                <h3 id={slug + '-heading-' + (i + 1)}>{chapter.heading}</h3>
                <p>
                  <KeyText>{chapter.text}</KeyText>
                </p>
              </div>
            </section>
            <figure data-current={active === i} data-past={i < active}>
              <button
                type="button"
                aria-label={(id ? 'Perbesar tangkapan layar. ' : 'Enlarge screenshot. ') + chapter.heading}
                onClick={() => view(i)}
              >
                <Image
                  src={chapter.src}
                  alt={chapter.caption}
                  width={chapter.width}
                  height={chapter.height}
                  unoptimized
                />
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="6" />
                  <path d="m15 15 6 6M7 10h6M10 7v6" />
                </svg>
              </button>
              <figcaption>{chapter.caption}</figcaption>
            </figure>
          </Fragment>
        ))}
      </div>
      <ScreenViewer locale={locale} dialog={dialog} shots={shots} index={selected} onSelect={setSelected} />
    </div>
  );
}
