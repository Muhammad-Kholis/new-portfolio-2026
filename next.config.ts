import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Serve pre-compressed local assets directly from CDN so Vercel Image Optimization
    // Transformations and Cache Writes stay at 0.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
}

export default nextConfig
