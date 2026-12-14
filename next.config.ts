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
      // Old WordPress blog posts moved under /blog
      { source: '/is-health-anxiety-taking-over-your-life', destination: '/blog/is-health-anxiety-taking-over-your-life', permanent: true },
      { source: '/is-your-job-making-you-sick-it-might-be-work-anxiety', destination: '/blog/is-your-job-making-you-sick-it-might-be-work-anxiety', permanent: true },
      { source: '/4-things-you-need-to-know-about-social-anxiety', destination: '/blog/4-things-you-need-to-know-about-social-anxiety', permanent: true },
      { source: '/category/:path*', destination: '/blog', permanent: true },
      { source: '/tag/:path*', destination: '/blog', permanent: true },
      { source: '/author/:path*', destination: '/about-me', permanent: true },
      { source: '/sample-page', destination: '/', permanent: true },
      { source: '/feed', destination: '/blog', permanent: true },
      { source: '/wp-admin/:path*', destination: '/studio', permanent: false },
    ]
  },
}

export default nextConfig
