import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // Only the production domain is indexable; Vercel preview URLs are blocked.
  const isProd = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : true
  return {
    rules: isProd ? { userAgent: '*', allow: '/', disallow: ['/studio', '/api'] } : { userAgent: '*', disallow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
