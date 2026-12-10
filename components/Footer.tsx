import Image from 'next/image'
import Link from 'next/link'
import { getSettings } from '@/lib/content'
import { NAV, mailHref, telHref } from '@/lib/site'
import { Picture } from './Picture'

export async function Footer() {
  const s = await getSettings()
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Image className="flogo" src="/images/camden-therapist-logo.png" alt="Camden Therapist" width={600} height={194} style={{ width: 'auto' }} />
            <p>{s.footerText}</p>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              {NAV.slice(1).map((n) => (<li key={n.href}><Link href={n.href}>{n.label}</Link></li>))}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={mailHref(s.email)}>{s.email}</a></li>
              <li><a href={telHref(s.phone)}>{s.phone}</a></li>
            </ul>
          </div>
          <div><Picture img={s.bacpBadge} className="bacp" sizes="170px" /></div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {s.siteName}</span>
          <span className="legal-links">
            <Link href="/privacy-notice">Privacy notice</Link>
            <span>Brought to life by <a href="https://www.discoverable.co.uk/" target="_blank" rel="noopener">Discoverable</a></span>
          </span>
        </div>
      </div>
    </footer>
  )
}
