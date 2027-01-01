import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Next 16 only serves qualities listed here. Everything renders at 75,
    // so keep the allowlist tight (it also stops optimizer abuse).
    qualities: [75],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // 512 fills the gap between 384 and 640 for crisp 2x mobile/card loads;
    // 900 matches the max-w-4xl (864px) featured image on the service pages,
    // so DPR1 browsers pick 900w instead of jumping to 1080w (~12% smaller).
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512, 900],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days image cache
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  headers: async () => [
    {
      // Baseline security headers for every page and API response.
      source: '/:path*',
      headers: [
        {
          key: 'Content-Security-Policy',
          // Same-origin only for frames/forms/objects; images limited to the
          // site + Unsplash; scripts self + inline (Next.js bootstrap).
          // 'unsafe-eval' stays dev-only — production never needs it.
          value: [
            "default-src 'self'",
            process.env.NODE_ENV === 'production'
              ? "script-src 'self' 'unsafe-inline'"
              : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob: https://images.unsplash.com",
            "font-src 'self' data:",
            "connect-src 'self'",
            "frame-ancestors 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "object-src 'none'",
            'upgrade-insecure-requests',
          ].join('; '),
        },
        // Clickjacking
        { key: 'X-Frame-Options', value: 'DENY' },
        // MIME-sniffing
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        // Limit referrer leakage
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        // No camera/mic/geolocation/payment APIs
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        },
        // HTTPS enforcement (ignored on plain-HTTP local dev)
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        // Isolate browsing context (anti Spectre-style leaks / window hijack)
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
        // Flash/PDF-style policies
        { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
      ],
    },
    {
      // API responses carry bookings/messages PII — never cache them.
      source: '/api/:path*',
      headers: [{ key: 'Cache-Control', value: 'no-store' }],
    },
    {
      source: "/images/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/(favicon.png|apple-touch-icon.png)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/logo.png",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
  ],
};

export default nextConfig;
