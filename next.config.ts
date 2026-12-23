import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/work/pos-custom", destination: "/work/online-shop", permanent: true }];
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
