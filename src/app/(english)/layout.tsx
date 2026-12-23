import { SiteLayout, siteMetadata } from '@/components/SiteLayout';

export const metadata = siteMetadata('en');

export default function Layout({ children }: LayoutProps<'/'>) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
