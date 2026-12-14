'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV } from '@/lib/site'

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href + '/'))

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link href="/" className="logo" aria-label="Camden Therapist home">
          <Image src="/images/camden-therapist-logo.png" alt="Camden Therapist" width={600} height={194} priority style={{ width: 'auto' }} />
        </Link>
        <ul>
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={isActive(item.href) ? 'active' : undefined} aria-current={pathname === item.href ? 'page' : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn btn-cta">Get in touch</Link>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav id="mobile-menu" className={open ? 'mobile-menu open' : 'mobile-menu'} aria-label="Mobile">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>
        ))}
        <Link href="/contact" className="btn btn-cta">Get in touch</Link>
      </nav>
    </header>
  )
}
