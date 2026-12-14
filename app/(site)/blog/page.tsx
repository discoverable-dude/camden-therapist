import Link from 'next/link'
import { CtaBand } from '@/components/CtaBand'
import { Icon } from '@/components/Icon'
import { getPosts } from '@/lib/content'
import { formatDate } from '@/lib/dates'
import { pageMetadata } from '@/lib/seo'
import { stegaClean } from 'next-sanity'

export async function generateMetadata() {
  return pageMetadata(
    {
      title: 'Blog',
      description: 'Articles on anxiety, relationships and wellbeing from Cordy Griffiths, a BACP-accredited therapist in Camden.',
    },
    '/blog',
  )
}

export default async function BlogPage() {
  const { posts } = await getPosts()
  return (
    <>
      <section className="phero" style={{ paddingBottom: 0 }}>
        <div className="wrap narrow">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / Blog</nav>
          <h1>Blog</h1>
          <p className="lede">Articles on anxiety, relationships and wellbeing.</p>
          <ul className="post-list">
            {posts.map((p) => {
              const href = `/blog/${stegaClean(p.slug)}`
              return (
                <li className="post-card" key={stegaClean(p.slug)}>
                  <p className="post-date"><time dateTime={stegaClean(p.publishedAt)}>{formatDate(p.publishedAt)}</time></p>
                  <h2><Link href={href}>{p.title}</Link></h2>
                  {p.description ? <p>{p.description}</p> : null}
                  <Link href={href} className="textlink">Read the article <Icon name="arrow" /></Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
