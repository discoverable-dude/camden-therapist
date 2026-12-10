import { ServicePageView } from '@/components/ServicePageView'
import { getIndividual, getSettings } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getIndividual(false)
  return pageMetadata(p.seo, '/individual-therapy', p.image)
}

export default async function IndividualTherapyPage() {
  const [p, s] = await Promise.all([getIndividual(), getSettings()])
  return <ServicePageView p={p} fee={s.individualFee} />
}
