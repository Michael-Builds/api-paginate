import path from "path";
import type { NextConfig } from "next";

const projectRoot = path.resolve(process.cwd(), ".."); // paginator/
const webDir = process.cwd(); // web/
const paginatorPath = path.join(projectRoot, "dist", "index.mjs");
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");

const nextConfig: NextConfig = {
  transpilePackages: ["paginator"],
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      paginator: paginatorPath,
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      paginator: paginatorPath,
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
