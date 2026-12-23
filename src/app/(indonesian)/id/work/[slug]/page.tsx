import { ProjectPage, projectMetadata, projectParams } from '@/components/ProjectPage';

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<'/id/work/[slug]'>) {
  return projectMetadata((await params).slug, 'id');
}

export default function Page({ params }: PageProps<'/id/work/[slug]'>) {
  return <ProjectPage params={params} locale="id" />;
}
