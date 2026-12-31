import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const nextConfig = {
  output: "export",
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  images: process.env.NEXT_PUBLIC_NETLIFY_IMAGE_CDN === "true"
    ? { loader: "custom", loaderFile: "./lib/netlify-image-loader.ts" }
    : { unoptimized: true },
} satisfies NextConfig;

export default nextConfig;
