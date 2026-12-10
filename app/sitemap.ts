import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ['/', 1],
    ['/about-me', 0.8],
    ['/individual-therapy', 0.9],
    ['/couples-therapy', 0.9],
    ['/fees-and-locations', 0.8],
    ['/contact', 0.7],
    ['/privacy-notice', 0.2],
  ]
  return pages.map(([path, priority]) => ({ url: `${SITE_URL}${path === '/' ? '' : path}`, changeFrequency: 'monthly', priority }))
}
