import type { Metadata, Viewport } from 'next'
import { Figtree, Newsreader } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SITE_URL } from '@/lib/site'
import '../globals.css'

const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const heading = Newsreader({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-heading', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Camden Therapist | Counselling & Psychotherapy in Camden', template: '%s | Camden Therapist' },
  openGraph: { siteName: 'Camden Therapist', locale: 'en_GB', type: 'website', images: ['/images/cordy-griffiths.jpg'] },
}

export const viewport: Viewport = { themeColor: '#F8F5EF' }

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${body.variable} ${heading.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
