import { CtaBand } from '@/components/CtaBand'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { Picture } from '@/components/Picture'
import { getAbout, getSettings } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const a = await getAbout(false)
  return pageMetadata(a.seo, '/about-me', a.image)
}

export default async function AboutPage() {
  const [a, s] = await Promise.all([getAbout(), getSettings()])
  return (
    <>
      <PageHero crumb="About me" heading={a.heading} intro={a.intro} image={a.image} portrait secondary={{ href: '/fees-and-locations', label: 'Fees & locations' }} />

      <section className="section tint">
        <div className="wrap narrow">
          <h2>{a.approachHeading}</h2>
          {a.approachText.map((p, i) => (<p key={i}>{p}</p>))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{a.expectHeading}</h2>
          <p className="lede">{a.expectIntro}</p>
          <ol className="steps" data-count={a.steps.length} style={{ marginTop: 40, listStyle: 'none' }}>
            {a.steps.map((st, i) => (
              <li className="step" key={st.title}><div className="n" aria-hidden="true">{i + 1}</div><h3>{st.title}</h3><p>{st.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <h2>{a.qualificationsHeading}</h2>
            <ul className="quals">
              {a.qualifications.map((q) => (
                <li key={q.title}><Icon name="check" /><div><strong>{q.title}</strong><span>{q.institution}</span></div></li>
              ))}
            </ul>
          </div>
          <div className="badge-box">
            <Picture img={s.bacpBadge} sizes="260px" />
            <p>{a.accreditationText}</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
