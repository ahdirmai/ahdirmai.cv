import { SiteLayout, siteMetadata } from '@/components/SiteLayout';

export const metadata = siteMetadata('id');

export default function Layout({ children }: LayoutProps<'/id'>) {
  return <SiteLayout locale="id">{children}</SiteLayout>;
}
