import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack config (Next.js 16 default)
  turbopack: {},
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  // Server externals for native modules
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
