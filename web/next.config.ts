import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The package shown on the site is the workspace root.
  turbopack: { root: path.join(process.cwd(), "..") },
};

export default nextConfig;
