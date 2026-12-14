import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/content'
import { SITE_URL } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number][] = [
    ['/', 1],
    ['/about-me', 0.8],
    ['/individual-therapy', 0.9],
    ['/couples-therapy', 0.9],
    ['/fees-and-locations', 0.8],
    ['/contact', 0.7],
    ['/blog', 0.6],
    ['/privacy-notice', 0.2],
  ]
  const { posts } = await getPosts(false)
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE_URL}${path === '/' ? '' : path}`, changeFrequency: 'monthly' as const, priority })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.publishedAt, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ]
}
