'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Arrow, Wordmark } from './Icons';

function ThemeButton() {
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    function update() {
      let saved;
      try {
        saved = localStorage.getItem('portfolio-theme');
      } catch {
        return;
      }
      document.documentElement.dataset.theme =
        saved === 'dark' || saved === 'light' ? saved : media.matches ? 'dark' : 'light';
    }
    media.addEventListener('change', update);
    window.addEventListener('storage', update);
    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* Private browsing can restrict storage. */
    }
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="moon" title="Switch to dark mode">
        <span className="sr-only">Switch to dark mode</span>
        <svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
          strokeLinejoin="round"
        >
          <path d="M20.8 14.1A9.1 9.1 0 0 1 9.9 3.2a9.1 9.1 0 1 0 10.9 10.9Z" />
        </svg>
      </span>
      <span className="sun" title="Switch to light mode">
        <span className="sr-only">Switch to light mode</span>
        <svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          fill="none"
        >
          <circle cx="12" cy="12" r="4.1" />
          <path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5l1.8 1.8m11.4 11.4 1.8 1.8m0-15-1.8 1.8M6.3 17.7l-1.8 1.8" />
        </svg>
      </span>
    </button>
  );
}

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
      <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="ahdirmai.id home">
        <Wordmark />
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
      <div className="header-actions">
        <ThemeButton />
        <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>
          Get in touch <Arrow />
        </a>
      </div>
    </header>
  );
}
