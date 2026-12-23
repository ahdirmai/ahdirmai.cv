'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import { localePath, type Locale } from '@/data/locale';
import { Arrow, Wordmark } from './Icons';

function ThemeButton({ id }: { id: boolean }) {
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

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (root.hasAttribute('data-theme-transition')) return;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    function applyTheme() {
      root.dataset.theme = theme;
      try {
        localStorage.setItem('portfolio-theme', theme);
      } catch {
        /* Private browsing can restrict storage. */
      }
    }

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme();
      return;
    }
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--theme-origin', `${x}px ${y}px`);
    root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`);
    root.dataset.themeTransition = '';
    const transition = document.startViewTransition(applyTheme);
    function finish() {
      delete root.dataset.themeTransition;
      root.style.removeProperty('--theme-origin');
      root.style.removeProperty('--theme-radius');
    }
    void transition.finished.then(finish, finish);
  }
  const dark = id ? 'Ganti ke mode gelap' : 'Switch to dark mode';
  const light = id ? 'Ganti ke mode terang' : 'Switch to light mode';
  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="moon" title={dark}>
        <span className="sr-only">{dark}</span>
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
      <span className="sun" title={light}>
        <span className="sr-only">{light}</span>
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

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = locale === 'id';
  const home = localePath(locale);
  const alternate = id ? pathname.replace(/^\/id(?=\/|$)/, '') || '/' : localePath('id', pathname);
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
      <Link href={home} className="brand" onClick={() => setOpen(false)} aria-label={id ? 'Beranda ahdirmai.id' : 'ahdirmai.id home'} prefetch={false}>
        <Wordmark />
      </Link>
      <button
        id="menu-toggle"
        type="button"
        aria-label={open ? (id ? 'Tutup navigasi' : 'Close navigation') : (id ? 'Buka navigasi' : 'Open navigation')}
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav id="navigation" aria-label={id ? 'Utama' : 'Main'} data-open={open}>
        <Link href={home + '#work'} onClick={() => setOpen(false)} prefetch={false}>
          {id ? 'Proyek' : 'Work'}
        </Link>
        <Link href={home + '#experience'} onClick={() => setOpen(false)} prefetch={false}>
          {id ? 'Pengalaman' : 'Experience'}
        </Link>
        <Link href={home + '#about'} onClick={() => setOpen(false)} prefetch={false}>
          {id ? 'Tentang' : 'About'}
        </Link>
      </nav>
      <div className="header-actions">
        <Link href={alternate} className="language-toggle" hrefLang={id ? 'en' : 'id'}
          lang={id ? 'en' : 'id'} aria-label={id ? 'EN — Read in English' : 'ID — Baca dalam bahasa Indonesia'} prefetch={false}>
          {id ? 'EN' : 'ID'}
        </Link>
        <ThemeButton id={id} />
        <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>
          {id ? 'Hubungi' : 'Get in touch'} <Arrow />
        </a>
      </div>
    </header>
  );
}
