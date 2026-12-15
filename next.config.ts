import type { NextConfig } from "next";

const isPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "1";

const nextConfig: NextConfig = isPages
  ? { output: "export", images: { unoptimized: true } }
  : {};

export default nextConfig;
