import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/CtaBand'
import { PostBody } from '@/components/PostBody'
import { getPost, getPosts } from '@/lib/content'
import { formatDate } from '@/lib/dates'
import { pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const { posts } = await getPosts(false)
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug, false)
  if (!post) return { title: 'Page not found', robots: { index: false } }
  const meta = pageMetadata({ title: post.seoTitle || post.title, description: post.description }, `/blog/${slug}`)
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.publishedAt } }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const jsonLd = stegaClean({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    url: `${SITE_URL}/blog/${slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    author: { '@type': 'Person', name: 'Cordy Griffiths', url: `${SITE_URL}/about-me` },
    publisher: { '@type': 'Organization', name: 'Camden Therapist', url: SITE_URL },
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="post-header">
          <div className="wrap narrow">
            <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
            <h1>{post.title}</h1>
            <p className="post-date">
              <time dateTime={stegaClean(post.publishedAt)}>{formatDate(post.publishedAt)}</time> · Cordy Griffiths
            </p>
          </div>
        </header>
        <div className="post-wrap">
          <div className="wrap narrow prose">
            <PostBody body={post.body} />
          </div>
        </div>
      </article>
      <CtaBand spaced={false} />
    </>
  )
}
