import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The vendored animation components ship with unused vars / refs; don't block
  // production builds on lint. Type checking stays on.
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
