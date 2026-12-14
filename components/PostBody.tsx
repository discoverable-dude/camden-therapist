import { PortableText, type PortableTextComponents, stegaClean } from 'next-sanity'
import Link from 'next/link'
import type { PostBodyBlock } from '@/lib/types'
import { Picture } from './Picture'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = stegaClean(String(value?.href ?? ''))
      if (href.startsWith('/')) return <Link href={href}>{children}</Link>
      if (href.startsWith('mailto:') || href.startsWith('tel:')) return <a href={href}>{children}</a>
      return (
        <a href={href} target="_blank" rel="noopener">
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({ value }) =>
      value?.src ? (
        <figure className="post-figure">
          <Picture img={{ src: value.src, alt: value.alt || '', w: value.w || 1200, h: value.h || 800 }} sizes="(max-width: 760px) 100vw, 480px" />
          {value.caption ? <figcaption>{value.caption}</figcaption> : null}
        </figure>
      ) : null,
  },
}

export function PostBody({ body }: { body: PostBodyBlock[] }) {
  return <PortableText value={body as never} components={components} />
}
