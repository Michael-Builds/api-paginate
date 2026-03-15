import path from "path";
import type { NextConfig } from "next";

const projectRoot = path.resolve(process.cwd(), ".."); // package root
const webDir = process.cwd(); // web/
const paginateJsonPath = path.join(projectRoot, "dist", "index.mjs");
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");

const nextConfig: NextConfig = {
  transpilePackages: ["api-paginate"],
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      "api-paginate": paginateJsonPath,
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "api-paginate": paginateJsonPath,
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
