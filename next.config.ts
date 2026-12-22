import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_BASE_PATH ? {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    images: { unoptimized: true },
  } : {}),
};

export default nextConfig;
