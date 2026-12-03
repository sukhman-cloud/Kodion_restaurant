import type { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // lucide-react ships per-icon files; rewrite barrel imports to direct paths.
  // react-icons does NOT — its sub-packages like 'react-icons/fa' are themselves
  // the leaf modules, so we let Next handle tree-shaking via optimizePackageImports.
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
    },
  },

  experimental: {
    // Next's first-class optimizer for these packages — strips unused exports
    // from react-icons sub-packages without needing path rewrites.
    optimizePackageImports: [
      'framer-motion',
      'react-icons',
      'react-icons/fa',
      'react-icons/fa6',
      'react-icons/hi',
      'react-icons/hi2',
      'react-icons/si',
      'lucide-react',
    ],
    // Inline critical CSS into the SSR HTML so it isn't render-blocking.
    inlineCss: true,
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'kodionsoftwares.com',
        pathname: '/**',
      },
    ],
  },

  async headers() {
    const securityHeaders = [
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
      },
    ];

    return [
      {
        source: '/:path*\\.(svg|webp|avif|png|jpg|jpeg|woff|woff2)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/all-svg/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Apply security headers to every HTML response. Static asset routes
        // above match more specifically and stay cache-only.
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
