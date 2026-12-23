'use client';
import { site } from '@/data/site';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  return (
    <header className="header">
      <Link className="header__name draw-underline" href="/" aria-label={`${site.name}, home`}>
        <span className="roll"><span>{site.name}</span><span aria-hidden="true">{site.name}</span></span>
      </Link>
      <nav className="header__nav" aria-label="Main">
        <a href={onHome ? '#work' : '/#work'}><Roll>Work</Roll></a>
        <a href={onHome ? '#about' : '/#about'}><Roll>About</Roll></a>
        <a href={`mailto:${site.email}`}><Roll>Contact</Roll></a>
      </nav>
    </header>
  );
}
