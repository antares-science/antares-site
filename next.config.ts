import type { NextConfig } from "next";

// Static export for the preview on GitHub Pages. For production hosting
// (own server or Vercel) drop `output`/`basePath` and add the Payload CMS admin.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
