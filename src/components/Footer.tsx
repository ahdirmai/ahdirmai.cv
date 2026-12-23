'use client';

import { publicPath } from '@/data/public-path';
import { useState } from 'react';
import { site } from '@/data/site';
import Image from 'next/image';
import { Arrow } from './Icons';

export function Footer() {
  const [notice, setNotice] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setNotice('Email copied');
    } catch {
      setNotice('Select the address to copy it manually.');
    }
    window.setTimeout(() => setNotice(''), 3000);
  }
  return (
    <footer className="shell" id="contact">
      <div className="signature">
        <div>
          <h2>
            Get in touch<span>.</span>
          </h2>
          <div className="email">
            <a href={'mailto:' + site.email}>
              {site.email}
              <Arrow />
            </a>
            <button onClick={copy} aria-label="Copy email address" title="Copy email address">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                stroke="currentColor"
                strokeWidth="1.7"
                fill="none"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M5 16a2 2 0 0 1-2-2V5c0-1 1-2 2-2h9c1 0 2 1 2 2" />
              </svg>
            </button>
            <span role="status">{notice}</span>
          </div>
        </div>
        <Image
          className="banner"
          src={publicPath('/brand/banner.png')}
          width={1200}
          height={630}
          unoptimized
          alt="ahdirmai.id — From Ideas To Solution, since 2022"
        />
      </div>
      <div className="colophon">
        <p>© 2026 {site.name}</p>
        <a href={site.github}>
          GitHub
          <Arrow />
        </a>
        <a href="#top">
          Back to top
          <Arrow direction="up" />
        </a>
      </div>
    </footer>
  );
}
