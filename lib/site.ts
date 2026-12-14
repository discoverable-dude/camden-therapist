import { stegaClean } from 'next-sanity'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.camdentherapist.co.uk').replace(/\/$/, '')

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about-me', label: 'About me' },
  { href: '/individual-therapy', label: 'Individual therapy' },
  { href: '/couples-therapy', label: 'Couples therapy' },
  { href: '/fees-and-locations', label: 'Fees & locations' },
  { href: '/blog', label: 'Blog' },
] as const

export const telHref = (phone: string) => 'tel:' + stegaClean(phone).replace(/[^\d+]/g, '')
export const mailHref = (email: string) => 'mailto:' + stegaClean(email).trim()
