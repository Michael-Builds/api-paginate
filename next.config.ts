import path from "path";
import type { NextConfig } from "next";

const projectRoot = path.resolve(process.cwd(), ".."); // package root
const webDir = process.cwd(); // web/
// Use path relative to web/ so Turbopack (no Windows absolute paths) and webpack both resolve
const apiPaginatePath = path.relative(webDir, path.join(projectRoot, "dist", "index.mjs")).replace(/\\/g, "/");
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");

const nextConfig: NextConfig = {
  transpilePackages: ["api-paginate"],
  turbopack: {
    resolveAlias: {
      "api-paginate": apiPaginatePath,
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "api-paginate": path.resolve(webDir, apiPaginatePath),
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
