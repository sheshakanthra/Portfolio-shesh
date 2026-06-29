import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // This project nests under a home dir that also has a lockfile; pin the root
  // so Turbopack doesn't walk up and pick the wrong one.
  turbopack: { root: __dirname },
  // GitHub avatars / OpenGraph images if ever referenced.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
