import type { Metadata } from 'next'
import type { Img, Seo } from './types'

export function pageMetadata(seo: Seo, path: string, image?: Img, opts: { absoluteTitle?: string } = {}): Metadata {
  return {
    title: opts.absoluteTitle ? { absolute: opts.absoluteTitle } : seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      title: opts.absoluteTitle ?? `${seo.title} | Camden Therapist`,
      description: seo.description,
      url: path,
      ...(image ? { images: [{ url: image.src, width: image.w, height: image.h, alt: image.alt }] } : {}),
    },
  }
}
