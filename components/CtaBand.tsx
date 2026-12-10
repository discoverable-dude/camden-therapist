import Link from 'next/link'
import { getSettings } from '@/lib/content'
import { mailHref, telHref } from '@/lib/site'
import { Icon } from './Icon'

export async function CtaBand({ spaced = true }: { spaced?: boolean }) {
  const s = await getSettings()
  return (
    <div className="band-wrap" style={spaced ? { paddingTop: 96 } : undefined}>
      <div className="wrap">
        <div className="band">
          <div>
            <h2>{s.ctaHeading}</h2>
            <p>{s.ctaText}</p>
          </div>
          <div className="actions">
            <Link href="/contact" className="btn btn-cta">Get in touch</Link>
            <a className="plain" href={telHref(s.phone)}><Icon name="phone" />{s.phone}</a>
            <a className="plain" href={mailHref(s.email)}><Icon name="mail" />{s.email}</a>
          </div>
        </div>
      </div>
    </div>
  )
}
