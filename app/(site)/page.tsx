import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { CtaBand } from '@/components/CtaBand'
import { Icon } from '@/components/Icon'
import { Picture } from '@/components/Picture'
import { getHome, getSettings } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { SITE_URL, telHref } from '@/lib/site'

export async function generateMetadata() {
  const home = await getHome(false)
  return pageMetadata(home.seo, '/', home.heroImage, { absoluteTitle: `Camden Therapist | ${home.seo.title}` })
}

export default async function HomePage() {
  const [h, s] = await Promise.all([getHome(), getSettings()])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#practice`,
    name: s.siteName,
    url: SITE_URL,
    image: h.heroImage.src.startsWith('http') ? h.heroImage.src : `${SITE_URL}${h.heroImage.src}`,
    description: h.seo.description,
    telephone: telHref(s.phone).replace('tel:', '').replace(/^0/, '+44'),
    email: s.email,
    priceRange: `£${s.individualFee}-£${s.couplesFee}`,
    areaServed: ['Kentish Town', 'Dartmouth Park', 'Camden', 'North London'].map((name) => ({ '@type': 'Place', name })),
    founder: {
      '@type': 'Person',
      name: 'Cordy Griffiths',
      jobTitle: 'Counsellor and Psychotherapist',
      memberOf: { '@type': 'Organization', name: 'British Association for Counselling and Psychotherapy' },
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(stegaClean(jsonLd)) }} />
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1>{h.heroHeading}</h1>
              <p className="lede">{h.heroText}</p>
              <div className="btn-row">
                <Link href="/contact" className="btn btn-cta">Get in touch</Link>
                <Link href="/fees-and-locations" className="btn btn-line">Fees &amp; locations</Link>
              </div>
            </div>
            <div className="portrait"><Picture img={h.heroImage} sizes="(max-width: 900px) 280px, 420px" priority /></div>
          </div>
          <div className="trust">
            {s.trustPoints.map((t) => (<div key={t.text}><Icon name={t.icon} />{t.text}</div>))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>{h.servicesHeading}</h2>
          <p className="lede">{h.servicesIntro}</p>
          <div className="grid-2" style={{ marginTop: 44 }}>
            {[
              { c: h.individualCard, href: '/individual-therapy' },
              { c: h.couplesCard, href: '/couples-therapy' },
            ].map(({ c, href }) => (
              <div className="card" key={href}>
                <Picture img={c.image} className="img" sizes="(max-width: 900px) 100vw, 550px" />
                <div className="body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <Link href={href} className="textlink">{c.linkLabel} <Icon name="arrow" /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>{h.specialismHeading}</h2>
            <p>{h.specialismText}</p>
            <div className="tags">{h.specialismTags.map((t) => (<span key={t}>{t}</span>))}</div>
            <p style={{ marginTop: 28 }}><Link href="/individual-therapy" className="textlink">See the issues I help with <Icon name="arrow" /></Link></p>
          </div>
          <Picture img={h.specialismImage} sizes="(max-width: 900px) 100vw, 520px" />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="portrait" style={{ margin: 0, maxWidth: 380 }}><Picture img={h.aboutImage} sizes="380px" /></div>
          <div>
            <h2>{h.aboutHeading}</h2>
            {h.aboutText.map((p, i) => (<p key={i}>{p}</p>))}
            <p style={{ marginTop: 28 }}><Link href="/about-me" className="textlink">More about how I work <Icon name="arrow" /></Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Fees</h2>
          <div className="grid-2" style={{ marginTop: 28 }}>
            <div className="fee" style={{ background: 'var(--sage-50)' }}><h3>Individual therapy</h3><div className="price">£{s.individualFee}</div><div className="per">per session</div></div>
            <div className="fee" style={{ background: 'var(--sage-50)' }}><h3>Couples therapy</h3><div className="price">£{s.couplesFee}</div><div className="per">per session</div></div>
          </div>
          <p style={{ marginTop: 24 }}><Link href="/fees-and-locations" className="textlink">Fees, BUPA cover and locations <Icon name="arrow" /></Link></p>
        </div>
      </section>

      <CtaBand spaced={false} />
    </>
  )
}
