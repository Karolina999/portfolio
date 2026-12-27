import type { NextConfig } from "next";

// Cache Components stays off: every route is prerendered at build time and
// unknown locales should return a real 404 through `dynamicParams = false`.
const nextConfig: NextConfig = {
  reactStrictMode: true,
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
