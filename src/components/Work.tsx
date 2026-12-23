'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from './Icons';

type Preview = { title: string; category: string; slug: string; model: string; tint: string };
export function Work({ items }: { items: Preview[] }) {
  const [list, setList] = useState(false);
  return (
    <section className="work shell" id="work">
      <div className="work-heading">
        <h2>
          Selected work<sup>({String(items.length).padStart(2, '0')})</sup>
        </h2>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button
            type="button"
            aria-label="Grid view"
            title="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              {[1, 10].map((x) =>
                [1, 10].map((y) => <rect x={x} y={y} width="7" height="7" rx="1.3" key={x + '-' + y} />),
              )}
            </svg>
          </button>
          <button
            type="button"
            aria-label="List view"
            title="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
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
      <ul className={list ? 'projects list' : 'projects grid'}>
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={'/work/' + p.slug} className="work-link" prefetch={false}>
              <div className="project-art" style={{ background: p.tint }}>
                <Image
                  src={'/objects/' + p.model + '.webp'}
                  alt=""
                  width={1200}
                  height={1000}
                  unoptimized
                />
              </div>
              <div className="project-copy">
                <h3>{p.title}</h3>
                <p>{p.category}</p>
              </div>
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
