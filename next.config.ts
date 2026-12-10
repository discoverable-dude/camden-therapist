import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async redirects() {
    // Old WordPress URLs.
    return [
      { source: '/privacy-policy', destination: '/privacy-notice', permanent: true },
      { source: '/wp-admin/:path*', destination: '/studio', permanent: false },
    ]
  },
}

export default nextConfig
