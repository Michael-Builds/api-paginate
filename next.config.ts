import path from "path";
import type { NextConfig } from "next";

const webDir = process.cwd();
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");
const apiPaginatePath = path.join(webDir, "node_modules", "api-paginate");

const nextConfig: NextConfig = {
  transpilePackages: ["api-paginate"],
  turbopack: {
    // Absolute path so Turbopack resolves from project root (fixes Vercel)
    resolveAlias: {
      "api-paginate": apiPaginatePath,
      tailwindcss: tailwindPath,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "api-paginate": apiPaginatePath,
      tailwindcss: tailwindPath,
    };
    return config;
  },
};

export default nextConfig;
