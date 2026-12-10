import 'server-only'
import { cache } from 'react'
import { client } from '@/sanity/client'
import {
  defaultAbout,
  defaultContact,
  defaultCouples,
  defaultFees,
  defaultHome,
  defaultIndividual,
  defaultPrivacy,
  defaultSettings,
} from './defaults'
import type {
  AboutPage,
  ContactPage,
  FeesPage,
  HomePage,
  PrivacyPage,
  ServicePage,
  SiteSettings,
} from './types'

// Every image field is projected to the same {src, alt, w, h} shape the site uses for local images.
const IMG = `{alt, "src": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height}`

const QUERIES = {
  siteSettings: `*[_id == "siteSettings"][0]{..., bacpBadge${IMG}}`,
  homePage: `*[_id == "homePage"][0]{..., heroImage${IMG}, specialismImage${IMG}, aboutImage${IMG},
    individualCard{..., image${IMG}}, couplesCard{..., image${IMG}}}`,
  aboutPage: `*[_id == "aboutPage"][0]{..., image${IMG}}`,
  individualTherapy: `*[_id == "individualTherapy"][0]{..., image${IMG}}`,
  couplesTherapy: `*[_id == "couplesTherapy"][0]{..., image${IMG}}`,
  feesPage: `*[_id == "feesPage"][0]{..., image${IMG}}`,
  contactPage: `*[_id == "contactPage"][0]`,
  privacyPage: `*[_id == "privacyPage"][0]{seo, heading, "body": body[]{"style": select(style == "h2" => "h2", "normal"), "text": pt::text(@)}}`,
} as const

type Plain = Record<string, unknown>
const isPlain = (v: unknown): v is Plain => typeof v === 'object' && v !== null && !Array.isArray(v)

// Fill anything missing in the CMS document from the launch defaults, so a half-filled
// document or an image without an upload never breaks a page.
function merge<T>(fallback: T, value: unknown): T {
  if (value === null || value === undefined || value === '') return fallback
  if (Array.isArray(fallback)) return (Array.isArray(value) && value.length ? value : fallback) as T
  if (isPlain(fallback)) {
    if (!isPlain(value)) return fallback
    if ('src' in fallback && !value.src) return fallback // image with no upload
    const out: Plain = {}
    const keys = new Set([...Object.keys(fallback), ...Object.keys(value).filter((k) => !k.startsWith('_'))])
    for (const key of keys) out[key] = merge((fallback as Plain)[key], value[key])
    return out as T
  }
  return value as T
}

async function load<T>(key: keyof typeof QUERIES, fallback: T): Promise<T> {
  if (!client) return fallback
  try {
    const data = await client.fetch(QUERIES[key], {}, { next: { revalidate: 60, tags: ['sanity', key] } })
    return merge(fallback, data)
  } catch (err) {
    console.error(`Sanity fetch failed for ${key}`, err)
    return fallback
  }
}

export const getSettings = cache(() => load<SiteSettings>('siteSettings', defaultSettings))
export const getHome = cache(() => load<HomePage>('homePage', defaultHome))
export const getAbout = cache(() => load<AboutPage>('aboutPage', defaultAbout))
export const getIndividual = cache(() => load<ServicePage>('individualTherapy', defaultIndividual))
export const getCouples = cache(() => load<ServicePage>('couplesTherapy', defaultCouples))
export const getFees = cache(() => load<FeesPage>('feesPage', defaultFees))
export const getContact = cache(() => load<ContactPage>('contactPage', defaultContact))
export const getPrivacy = cache(() => load<PrivacyPage>('privacyPage', defaultPrivacy))
