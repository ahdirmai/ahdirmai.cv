import type { MetadataRoute } from 'next';
import { projects, site, projectPath } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...projects.map((p) => projectPath(p.slug))].map((path) => ({ url: site.url + path }));
}
