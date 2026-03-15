import path from "path";
import type { NextConfig } from "next";

const projectRoot = path.resolve(process.cwd(), ".."); // package root
const webDir = process.cwd(); // web/
const paginateJsonPath = path.join(projectRoot, "dist", "index.mjs");
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");

const nextConfig: NextConfig = {
  transpilePackages: ["paginate-json"],
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      "paginate-json": paginateJsonPath,
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "paginate-json": paginateJsonPath,
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
