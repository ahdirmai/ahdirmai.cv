'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Arrow, Mark } from './Icons';

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="header shell"
      id="top"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="ahdirmai home">
        <Mark />
        ahdirmai
      </Link>
      <button
        id="menu-toggle"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav id="navigation" aria-label="Main" data-open={open}>
        <Link href="/#work" onClick={() => setOpen(false)}>
          Work
        </Link>
        <Link href="/#experience" onClick={() => setOpen(false)}>
          Experience
        </Link>
        <Link href="/#about" onClick={() => setOpen(false)}>
          About
        </Link>
      </nav>
      <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>
        Get in touch <Arrow />
      </a>
    </header>
  );
}
