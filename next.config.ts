import type { NextConfig } from "next";

// Cache Components stays off: every route is prerendered at build time and
// unknown locales should return a real 404 through `dynamicParams = false`.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // The root layout sits below the language, so no layout is left to wrap a
    // regular not-found page; `global-not-found.tsx` brings its own.
    globalNotFound: true,
  },
  // A server with only the files it needs, for the Docker image.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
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
