import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  serverExternalPackages: ['typescript'],
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
};
export default nextConfig;
