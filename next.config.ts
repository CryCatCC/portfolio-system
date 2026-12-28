import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Keystatic opens the GitHub App setup from http://127.0.0.1:3000, and dev blocks other origins by default.
  allowedDevOrigins: ["127.0.0.1"],
  // Storybook lives in public/storybook. Its files use relative paths, so it must be opened
  // from /storybook/index.html (a bare /storybook would load assets from the site root).
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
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
