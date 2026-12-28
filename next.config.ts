import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Keystatic opens the GitHub App setup from http://127.0.0.1:3000, and dev blocks other origins by default.
  allowedDevOrigins: ["127.0.0.1"],
  // Cases and their pictures are read from disk (src/lib/cases.ts, src/lib/imageSize.ts) when a page is
  // rebuilt on the server, but Next cannot see that and leaves the files out of the Vercel function.
  // Without this, a page that is rebuilt after its cache expires does not find its case and turns into a 404.
  outputFileTracingIncludes: {
    "/*": ["content/work/**/*", "public/images/work/**/*"],
  },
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
