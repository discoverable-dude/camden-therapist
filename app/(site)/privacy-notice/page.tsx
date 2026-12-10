import Link from 'next/link'
import { getPrivacy } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPrivacy(false)
  return pageMetadata(p.seo, '/privacy-notice')
}

export default async function PrivacyPage() {
  const p = await getPrivacy()
  return (
    <section className="phero">
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / Privacy notice</nav>
        <h1>{p.heading}</h1>
        <div className="prose" style={{ marginTop: 32 }}>
          {p.body.map((b, i) => (b.style === 'h2' ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}</p>))}
        </div>
      </div>
    </section>
  )
}
