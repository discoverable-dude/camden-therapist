import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { getContact, getFees, getSettings } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { mailHref, telHref } from '@/lib/site'
import { ContactForm } from './ContactForm'

export async function generateMetadata() {
  const c = await getContact(false)
  return pageMetadata(c.seo, '/contact')
}

export default async function ContactPage() {
  const [c, s, f] = await Promise.all([getContact(), getSettings(), getFees()])
  return (
    <>
      <section className="phero" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / Contact</nav>
          <h1>{c.heading}</h1>
          <p className="lede">{c.intro}</p>
        </div>
      </section>
      <section style={{ paddingBottom: 96 }}>
        <div className="wrap contact-grid">
          <ContactForm note={c.formNote} />
          <div className="aside">
            <div className="panel">
              <h3>Contact details</h3>
              <div className="info"><Icon name="mail" /><div><span>Email</span><a href={mailHref(s.email)}>{s.email}</a></div></div>
              <div className="info"><Icon name="phone" /><div><span>Phone</span><a href={telHref(s.phone)}>{s.phone}</a></div></div>
            </div>
            <div className="panel">
              <h3>Locations</h3>
              {f.locations.map((l) => (<div className="info" key={l.title}><Icon name={l.icon} /><div>{stegaClean(l.title) === 'Online' ? 'Online by Zoom' : l.title}</div></div>))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
