import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: './',
  },
  cacheComponents: true,
};

export default nextConfig;
