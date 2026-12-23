import type { NextConfig } from 'next';

const pages = process.env.GITHUB_PAGES === '1';

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: { globalNotFound: true },
  ...(pages
    ? { output: 'export', trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || '' }
    : {
        async redirects() {
          return [{ source: '/work/pos-custom', destination: '/work/online-shop', permanent: true }];
        },
      }),
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
