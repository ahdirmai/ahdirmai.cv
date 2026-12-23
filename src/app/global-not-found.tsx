import NotFound, { metadata as pageMetadata } from './(english)/not-found';
import { SiteLayout } from '@/components/SiteLayout';

export const metadata = pageMetadata;

export default function GlobalNotFound() {
  return <SiteLayout locale="en"><NotFound /></SiteLayout>;
}
