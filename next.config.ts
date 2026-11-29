import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle in .next/standalone (for cPanel / own server). Vercel ignores it.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Shared hosting (cPanel) usually can't run the image resizer, so the cPanel
    // build serves images as they are: build with NEXT_IMAGE_UNOPTIMIZED=1.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "1",
    // Stock placeholder photos (Unsplash), and photos uploaded through /admin (Vercel Blob).
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/site-photos/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
