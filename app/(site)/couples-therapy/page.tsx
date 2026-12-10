import { ServicePageView } from '@/components/ServicePageView'
import { getCouples, getSettings } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getCouples(false)
  return pageMetadata(p.seo, '/couples-therapy', p.image)
}

export default async function CouplesTherapyPage() {
  const [p, s] = await Promise.all([getCouples(), getSettings()])
  return <ServicePageView p={p} fee={s.couplesFee} />
}
