import type { MetadataRoute } from 'next';
import { projects, projectPath } from '@/data/site';
import { localeUrls } from '@/data/locale';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...projects.map((p) => projectPath(p.slug))].flatMap((path) => {
    const languages = localeUrls(path);
    return [languages.en, languages.id].map((url) => ({ url, alternates: { languages } }));
  });
}
