import { stegaClean } from 'next-sanity'
import { CtaBand } from '@/components/CtaBand'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { getFees, getSettings } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const f = await getFees(false)
  return pageMetadata(f.seo, '/fees-and-locations', f.image)
}

export default async function FeesPage() {
  const [f, s] = await Promise.all([getFees(), getSettings()])
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: f.faqs.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(stegaClean(faqLd)) }} />
      <PageHero crumb="Fees & locations" heading={f.heading} intro={f.intro} image={f.image} secondary={{ href: '/about-me', label: 'About me' }} />

      <section className="section tint">
        <div className="wrap">
          <h2>{f.feesHeading}</h2>
          <div className="grid-2" style={{ marginTop: 28 }}>
            <div className="fee"><h3>Individual therapy</h3><div className="price">£{s.individualFee}</div><div className="per">per session</div></div>
            <div className="fee"><h3>Couples therapy</h3><div className="price">£{s.couplesFee}</div><div className="per">per session</div></div>
          </div>
          <div className="bupa"><Icon name="heart" /><div>{s.bupaNote}</div></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{f.locationsHeading}</h2>
          <div className="grid-3" style={{ marginTop: 36 }}>
            {f.locations.map((l) => (
              <div className="panel" style={{ background: 'var(--sage-50)' }} key={l.title}>
                <h3><Icon name={l.icon} />{l.title}</h3>
                <p style={{ color: 'var(--muted)' }}>{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap narrow">
          <h2>{f.faqHeading}</h2>
          {f.faqs.map((q, i) => (
            <details key={q.question} open={i === 0}><summary>{q.question}</summary><p>{q.answer}</p></details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
