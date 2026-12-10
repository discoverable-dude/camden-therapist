import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { CtaBand } from './CtaBand'
import { Icon } from './Icon'
import { PageHero } from './PageHero'
import type { ServicePage } from '@/lib/types'

export function ServicePageView({ p, fee }: { p: ServicePage; fee: number }) {
  return (
    <>
      <PageHero crumb={p.heading} heading={p.heading} intro={p.intro} image={p.image} secondary={{ href: '/fees-and-locations', label: 'Fees & locations' }} />

      <section className="section tint">
        <div className="wrap narrow">
          <h2>{p.bodyHeading}</h2>
          {p.body.map((para, i) => (<p key={i}>{para}</p>))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{p.listHeading}</h2>
          {p.listIntro ? <p className="lede">{p.listIntro}</p> : null}
          <div className="grid-3" style={{ marginTop: 40 }}>
            {p.listItems.map((item) => (
              <div className="panel" style={{ background: 'var(--sage-50)' }} key={item.title}>
                <h3><Icon name={item.icon} />{item.title}</h3>
                {item.points?.length ? (
                  <ul>{item.points.map((pt) => (<li key={pt}>{pt}</li>))}</ul>
                ) : (
                  <p style={{ color: 'var(--muted)' }}>{item.text}</p>
                )}
              </div>
            ))}
          </div>
          {p.listFootnote ? <p style={{ marginTop: 28, color: 'var(--muted)' }}>{p.listFootnote}</p> : null}
        </div>
      </section>

      <section className="section tint">
        <div className="wrap grid-2">
          <div className="fee"><h3>{p.sessionHeading}</h3><div className="price">£{fee}</div><div className="per">per session</div><p className="note">{p.sessionNote}</p></div>
          <div className="fee">
            <h3>{p.sideHeading}</h3>
            <p className="note" style={{ marginTop: 8 }}>{p.sideText}</p>
            <Link href={stegaClean(p.sideLinkHref)} className="textlink" style={{ marginTop: 18 }}>{p.sideLinkLabel} <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
