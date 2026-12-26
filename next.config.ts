import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/services/engineering-teams", destination: "/services/dedicated-development-teams", permanent: true },
      { source: "/about", destination: "/company", permanent: true },
      { source: "/about/leadership", destination: "/company#leadership", permanent: true },
      { source: "/about/global-presence", destination: "/company#global-presence", permanent: true },
      { source: "/process", destination: "/company#process", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
