import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/data/site';
import { switzer, azeretMono } from './fonts';
import './globals.css';
import './detail.css';

const title = site.name + ' | ' + site.role;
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: '%s | ' + site.name },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: 'ahdirmai.id', images: [banner] },
  twitter: { card: 'summary_large_image', images: [banner] },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: 'ahdirmai.id',
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.github],
  email: site.email,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={switzer.variable + ' ' + azeretMono.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
