import type { NextConfig } from "next";

// GitHub Pages serves this repo at /Portfolio. The deploy workflow passes the
// right base path in PAGES_BASE_PATH; locally it is empty.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
