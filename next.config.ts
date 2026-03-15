import path from "path";
import type { NextConfig } from "next";

const webDir = process.cwd();
const tailwindPath = path.join(webDir, "node_modules", "tailwindcss");
const apiPaginatePath = path.join(webDir, "node_modules", "api-paginate");
// Relative paths for Turbopack (dev) — absolute Windows paths break "windows imports are not implemented yet"
const apiPaginateRelative = "node_modules/api-paginate";
const tailwindRelative = "node_modules/tailwindcss";

const nextConfig: NextConfig = {
  transpilePackages: ["api-paginate"],
  turbopack: {
    root: webDir,
    resolveAlias: {
      "api-paginate": apiPaginateRelative,
      tailwindcss: tailwindRelative,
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
