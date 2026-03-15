import path from "path";
import type { NextConfig } from "next";

const webDir = process.cwd(); // web/
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");

const nextConfig: NextConfig = {
  transpilePackages: ["api-paginate"],
  turbopack: {
    resolveAlias: {
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
