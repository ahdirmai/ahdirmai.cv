import { publicPath } from '@/data/public-path';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { projects, projectPath, site } from '@/data/site';
import { proyek } from '@/data/indonesian';
import { alternatives, localePath, type Locale } from '@/data/locale';
import { ObjectPoster } from './ObjectPoster';
import { Arrow } from '@/components/Icons';
import { KeyText, plainText } from '@/components/KeyText';
import { ObjectView } from '@/components/ObjectView';
import { Walkthrough } from '@/components/Walkthrough';
import sizes from '../../public/work/sizes.json';

type Props = { params: Promise<{ slug: string }>; locale: Locale };

export function projectParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function projectMetadata(slug: string, locale: Locale): Metadata {
  const id = locale === 'id';
  const project = (id ? proyek : projects).find((p) => p.slug === slug);
  if (!project) return {};
  const [heading, , file] = project.chapters[0];
  const path = '/work/' + slug + '/' + file + '.webp';
  const alt = alternatives(locale, projectPath(slug));
  const title = id ? 'Studi kasus ' + project.title : project.title + ' case study';
  const description = plainText(project.summary);
  const images = [{ url: site.url + path, alt: heading, ...sizes[path as keyof typeof sizes] }];
  return {
    title, description, alternates: alt,
    openGraph: {
      type: 'website', siteName: 'ahdirmai.id', title, description, url: alt.canonical, images,
      locale: id ? 'id_ID' : 'en_US', alternateLocale: id ? 'en_US' : 'id_ID',
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export function ProjectPage({ params, locale }: Props) {
  return (
    <Suspense fallback={
      <p className="shell pending" role="status">
        {locale === 'id' ? 'Memuat studi kasus…' : 'Loading case study…'}
      </p>
    }>
      <Study params={params} locale={locale} />
    </Suspense>
  );
}

async function Study({ params, locale }: Props) {
  const { slug } = await params;
  const id = locale === 'id';
  const collection = id ? proyek : projects;
  const index = collection.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = collection[index];
  const next = collection[(index + 1) % collection.length];
  const previous = collection[(index + collection.length - 1) % collection.length];

  function image(file: string, heading: string, caption: string) {
    const src = '/work/' + slug + '/' + file + '.webp';
    const dimensions = sizes[src as keyof typeof sizes];
    if (!dimensions) throw new Error('Missing screenshot dimensions for ' + src);
    return { src: publicPath(src), heading, caption, ...dimensions };
  }
  const chapters = project.chapters.map(([heading, text, file, caption]) => ({
    ...image(file, heading, caption),
    text,
  }));
  const extras =
    project.extraScreens?.map(([file, heading, caption]) => image(file, heading, caption)) ?? [];

  return (
    <article className="case shell" style={{ '--tint': project.tint } as CSSProperties}>
      <nav className="case-nav" aria-label={id ? 'Navigasi proyek' : 'Project navigation'}>
        <Link href={localePath(locale) + '#work'} prefetch={false} className="back">
          <Arrow direction="left" />
          {id ? 'Semua proyek' : 'All work'}
        </Link>
        <div>
          <Link
            href={localePath(locale, projectPath(previous.slug))} prefetch={false}
            aria-label={(id ? 'Proyek sebelumnya, ' : 'Previous project, ') + previous.title}
            title={previous.title}
          >
            <Arrow direction="left" />
          </Link>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(collection.length).padStart(2, '0')}
          </span>
          <Link
            href={localePath(locale, projectPath(next.slug))} prefetch={false}
            aria-label={(id ? 'Proyek berikutnya, ' : 'Next project, ') + next.title}
            title={next.title}
          >
            <Arrow direction="right" />
          </Link>
        </div>
      </nav>
      <section className="case-intro">
        <div className="case-lead">
          <p className="role">
            <i aria-hidden="true" />
            {project.category}
          </p>
          <h1>
            {project.title}
            <span>.</span>
          </h1>
          <p>
            <KeyText>{project.summary}</KeyText>
          </p>
          <div className="case-actions">
            <a href={'#' + slug + '-walkthrough'} className="button">
              {id ? 'Jelajahi produk' : 'Explore the product'} <Arrow direction="down" />
            </a>
            {project.website && (
              <a className="visit" href={project.website}>
                {id ? 'Kunjungi situs' : 'Visit website'} <Arrow />
              </a>
            )}
          </div>
        </div>
        <div className="stage">
          <ObjectView key={slug} model={project.model} locale={locale} description={project.object} />
        </div>
        <div className="case-facts">
          <dl>
            <div>
              <dt>{id ? 'Peran saya' : 'My role'}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>{id ? 'Tahun' : 'Year'}</dt>
              <dd>2026</dd>
            </div>
            <div>
              <dt>{id ? 'Teknologi' : 'Tools'}</dt>
              <dd>{project.stack}</dd>
            </div>
          </dl>
          <h2>{id ? 'Hasil' : 'Outcome'}</h2>
          <p>
            <KeyText>{project.outcome}</KeyText>
          </p>
        </div>
      </section>
      <Walkthrough locale={locale} key={slug} slug={slug} chapters={chapters} extras={extras} />
      <Link className="next" href={localePath(locale, projectPath(next.slug))} prefetch={false}>
        <div>
          <span>{id ? 'Proyek berikutnya' : 'Next project'}</span>
          <strong>
            {next.title} <Arrow direction="right" />
          </strong>
        </div>
        <ObjectPoster model={next.model} sizes="(max-width: 760px) 140px, 260px" />
      </Link>
    </article>
  );
}
