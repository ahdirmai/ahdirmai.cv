import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { projects, projectPath } from '@/data/site';
import { Arrow } from '@/components/Icons';
import { ObjectView } from '@/components/ObjectView';
import { Screen } from '@/components/Screen';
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
        description: project.summary,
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

  return (
    <article className="case shell">
      <Link href="/#work" className="back">
        <Arrow direction="left" />
        All work
      </Link>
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
          <p>{project.summary}</p>
          {project.website && (
            <a className="button" href={project.website}>
              Visit website <Arrow />
            </a>
          )}
        </div>
        <div className="stage" style={{ background: project.tint }}>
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
          <p>{project.outcome}</p>
        </div>
      </section>
      {project.chapters.map(([heading, text, file, caption]) => {
        const src = '/work/' + slug + '/' + file + '.webp';
        const dimensions = sizes[src as keyof typeof sizes];
        return (
          <section className="chapter" key={file}>
            <div>
              <h2>{heading}</h2>
              <p>{text}</p>
            </div>
            <Screen src={src} caption={caption} {...dimensions} />
          </section>
        );
      })}
      <Link className="next" href={projectPath(next.slug)}>
        <span>Next project</span>
        <strong>
          {next.title} <Arrow direction="right" />
        </strong>
      </Link>
    </article>
  );
}
