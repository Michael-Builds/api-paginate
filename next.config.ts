import path from "path";
import type { NextConfig } from "next";

const projectRoot = path.resolve(process.cwd(), ".."); // package root
const webDir = process.cwd(); // web/
const laravelPaginatePath = path.join(projectRoot, "dist", "index.mjs");
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");

const nextConfig: NextConfig = {
  transpilePackages: ["laravel-paginate"],
  turbopack: {
    root: projectRoot,
    resolveAlias: {
      "laravel-paginate": laravelPaginatePath,
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "laravel-paginate": laravelPaginatePath,
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
