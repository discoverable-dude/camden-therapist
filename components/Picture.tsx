import { stegaClean } from 'next-sanity'
import Image from 'next/image'
import type { Img } from '@/lib/types'

// Wraps next/image for both local launch images and Sanity uploads.
export function Picture({ img, className, sizes, priority }: { img: Img; className?: string; sizes: string; priority?: boolean }) {
  return <Image src={stegaClean(img.src)} alt={img.alt} width={img.w} height={img.h} className={className} sizes={sizes} priority={priority} />
}
