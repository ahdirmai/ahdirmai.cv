import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/data/site';
import { alternatives, type Locale } from '@/data/locale';
import { switzer, azeretMono } from '@/app/fonts';
import '@/app/globals.css';
import '@/app/detail.css';

// Apply the saved preference before the first paint, even on a direct case-study link.
const themeScript = `(() => {
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch {}
  document.documentElement.dataset.theme = saved === 'dark' || saved === 'light'
    ? saved : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();`;
const banner = {
  url: site.url + '/brand/banner.png',
  width: 1200,
  height: 630,
  alt: 'ahdirmai.id — From Ideas To Solution, since 2022',
};

export function siteMetadata(locale: Locale): Metadata {
  const id = locale === 'id';
  const title = site.name + (id ? ' | Web Developer Banjarmasin' : ' | Web Developer in Banjarmasin');
  const description = id
    ? 'Ridha Fahmi Junaidi, programmer di Banjarmasin. Saya membuat website bisnis, aplikasi web, alat AI, dan otomasi. Lihat proyek dan hubungi saya untuk membahas kebutuhan Anda.'
    : 'Ridha Fahmi Junaidi is a web developer and software engineer in Banjarmasin, Indonesia. Explore websites, web apps, AI tools, and automation I’ve built.';
  const alternates = alternatives(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: '%s | ' + site.name },
    description,
    alternates,
    openGraph: {
      type: 'website', siteName: 'ahdirmai.id', url: alternates.canonical, title, description,
      locale: id ? 'id_ID' : 'en_US', alternateLocale: id ? 'en_US' : 'id_ID', images: [banner],
    },
    twitter: { card: 'summary_large_image', title, description, images: [banner] },
  };
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: 'ahdirmai.id',
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.github],
  email: site.email,
  homeLocation: { '@type': 'Place', name: 'Banjarmasin, Indonesia' },
  knowsAbout: ['Web development', 'Software engineering', 'AI tools', 'Automation'],
};

export function SiteLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={switzer.variable + ' ' + azeretMono.variable}
      suppressHydrationWarning
    >
      {/* This shared root shell needs its theme script before the first paint. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {locale === 'id' ? 'Lewati ke konten' : 'Skip to content'}
        </a>
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
