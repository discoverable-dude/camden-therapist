import Link from 'next/link'
import type { Img } from '@/lib/types'
import { Picture } from './Picture'

export function PageHero({
  crumb, heading, intro, image, portrait, secondary,
}: {
  crumb: string
  heading: string
  intro: string | string[]
  image: Img
  portrait?: boolean
  secondary: { href: string; label: string }
}) {
  const paras = Array.isArray(intro) ? intro : [intro]
  return (
    <section className="phero">
      <div className="wrap phero-grid">
        <div>
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / {crumb}</nav>
          <h1>{heading}</h1>
          {paras.map((p, i) => (<p key={i} className="lede">{p}</p>))}
          <div className="btn-row">
            <Link href="/contact" className="btn btn-cta">Get in touch</Link>
            <Link href={secondary.href} className="btn btn-line">{secondary.label}</Link>
          </div>
        </div>
        <div className={portrait ? 'media portrait-sm' : 'media'}>
          <Picture img={image} sizes="(max-width: 900px) 100vw, 540px" priority />
        </div>
      </div>
    </section>
  )
}
