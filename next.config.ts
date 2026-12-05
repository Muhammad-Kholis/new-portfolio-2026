import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Cache optimized images for 31 days (default is 4 hours) to reduce Vercel transformations & cache writes.
    // Set `unoptimized: true` once all local assets in `public/` are pre-compressed to drop transformations to 0.
    minimumCacheTTL: 2678400,
    formats: ["image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
}

export default nextConfig
