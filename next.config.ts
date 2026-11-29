import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      "isomorphic-dompurify": "./src/lib/empty-shim.ts",
      jsdom: "./src/lib/empty-shim.ts",
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "isomorphic-dompurify": false,
      jsdom: false,
    };
    return config;
  },
};

export default nextConfig;


