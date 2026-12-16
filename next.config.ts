import type { NextConfig } from "next";

// Static export for GitHub Pages. The site is served from https://<user>.github.io/kcreatives, so the
// deploy workflow sets NEXT_PUBLIC_BASE_PATH=/kcreatives; locally it is empty and the site runs at "/".
// (Cache Components / Partial Prefetching are not supported with output: "export".)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // GitHub Pages has no image optimisation server.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
