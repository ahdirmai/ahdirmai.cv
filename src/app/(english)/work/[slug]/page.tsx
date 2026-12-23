import { ProjectPage, projectMetadata, projectParams } from '@/components/ProjectPage';

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>) {
  return projectMetadata((await params).slug, 'en');
}

export default function Page({ params }: PageProps<'/work/[slug]'>) {
  return <ProjectPage params={params} locale="en" />;
}
