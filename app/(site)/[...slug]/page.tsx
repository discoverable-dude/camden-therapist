import { notFound } from 'next/navigation'

export const metadata = { title: 'Page not found', robots: { index: false } }

// Sends unknown URLs to app/(site)/not-found.tsx so the 404 page keeps the site header and footer.
export default function CatchAll() {
  notFound()
}
