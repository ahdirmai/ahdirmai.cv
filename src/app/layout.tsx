import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/data/site';
import { switzer, azeretMono } from './fonts';
import './globals.css';

const title = site.name + ' | ' + site.role;
const banner = {
  url: '/brand/banner.png',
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
    <html lang="en" className={switzer.variable + ' ' + azeretMono.variable}>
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
