import { publicPath } from '@/data/public-path';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { projects, projectPath } from '@/data/site';
import { Arrow } from '@/components/Icons';
import { KeyText, plainText } from '@/components/KeyText';
import { ObjectView } from '@/components/ObjectView';
import { Walkthrough } from '@/components/Walkthrough';
import sizes from '../../../../public/work/sizes.json';

type Props = PageProps<'/work/[slug]'>;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? {
        title: project.title + ' case study',
        description: plainText(project.summary),
        alternates: { canonical: projectPath(slug) },
      }
    : {};
}

export default function WorkPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <p className="shell pending" role="status">
          Loading case study…
        </p>
      }
    >
      <Study params={params} />
    </Suspense>
  );
}

async function Study({ params }: Pick<Props, 'params'>) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index + projects.length - 1) % projects.length];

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
      <nav className="case-nav" aria-label="Project navigation">
        <Link href="/#work" className="back">
          <Arrow direction="left" />
          All work
        </Link>
        <div>
          <Link
            href={projectPath(previous.slug)}
            aria-label={'Previous project, ' + previous.title}
            title={previous.title}
          >
            <Arrow direction="left" />
          </Link>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <Link
            href={projectPath(next.slug)}
            aria-label={'Next project, ' + next.title}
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
              Explore the product <Arrow direction="down" />
            </a>
            {project.website && (
              <a className="visit" href={project.website}>
                Visit website <Arrow />
              </a>
            )}
          </div>
        </div>
        <div className="stage">
          <ObjectView key={slug} model={project.model} description={project.object} />
        </div>
        <div className="case-facts">
          <dl>
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>2026</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{project.stack}</dd>
            </div>
          </dl>
          <h2>Outcome</h2>
          <p>
            <KeyText>{project.outcome}</KeyText>
          </p>
        </div>
      </section>
      <Walkthrough key={slug} slug={slug} chapters={chapters} extras={extras} />
      <Link className="next" href={projectPath(next.slug)}>
        <div>
          <span>Next project</span>
          <strong>
            {next.title} <Arrow direction="right" />
          </strong>
        </div>
        <Image
          alt=""
          width={1200}
          height={1000}
          src={publicPath('/objects/' + next.model + '.webp')}
          unoptimized
        />
      </Link>
    </article>
  );
}
