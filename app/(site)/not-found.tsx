import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lede" style={{ margin: '16px auto 0' }}>The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link href="/" className="btn btn-line">Go to the home page</Link>
          <Link href="/contact" className="btn btn-cta">Get in touch</Link>
        </div>
      </div>
    </section>
  )
}
