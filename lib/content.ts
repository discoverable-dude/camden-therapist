import 'server-only'
import { cache } from 'react'
import { sanityFetch } from '@/sanity/live'

// Every Sanity fetch carries this cache tag so the publish webhook (/api/revalidate) can clear it.
export const SANITY_TAG = 'sanity-content'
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
import postsDefault from './posts-default.json'
import type {
  AboutPage,
  Post,
  PostSummary,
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

async function load<T>(key: keyof typeof QUERIES, fallback: T, stega: boolean): Promise<T> {
  try {
    const { data } = await sanityFetch({ query: QUERIES[key], ...(stega ? {} : { stega: false }),
      tags: [SANITY_TAG] })
    return merge(fallback, data)
  } catch (err) {
    console.error(`Sanity fetch failed for ${key}`, err)
    return fallback
  }
}

// Pass stega=false for page metadata: titles and descriptions must stay free of edit markers.
export const getSettings = cache((stega: boolean = true) => load<SiteSettings>('siteSettings', defaultSettings, stega))
export const getHome = cache((stega: boolean = true) => load<HomePage>('homePage', defaultHome, stega))
export const getAbout = cache((stega: boolean = true) => load<AboutPage>('aboutPage', defaultAbout, stega))
export const getIndividual = cache((stega: boolean = true) => load<ServicePage>('individualTherapy', defaultIndividual, stega))
export const getCouples = cache((stega: boolean = true) => load<ServicePage>('couplesTherapy', defaultCouples, stega))
export const getFees = cache((stega: boolean = true) => load<FeesPage>('feesPage', defaultFees, stega))
export const getContact = cache((stega: boolean = true) => load<ContactPage>('contactPage', defaultContact, stega))
export const getPrivacy = cache((stega: boolean = true) => load<PrivacyPage>('privacyPage', defaultPrivacy, stega))

// ---------- Blog ----------
const defaultPosts = (postsDefault as unknown as Post[]).slice().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
const POST_SUMMARY = `title, "slug": slug.current, description, publishedAt`
const POST_FULL = `${POST_SUMMARY}, seoTitle, body[]{..., _type == "image" => {_type, _key, alt, caption, "src": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height}}`

// Uses Sanity's posts once any exist; until the posts are loaded into Sanity it shows the migrated ones.
export const getPosts = cache(async (stega: boolean = true): Promise<{ posts: PostSummary[]; fromSanity: boolean }> => {
  try {
    const { data } = await sanityFetch({
      query: `*[_type == "post" && defined(slug.current) && defined(publishedAt)] | order(publishedAt desc){${POST_SUMMARY}}`,
      ...(stega ? {} : { stega: false }),
      tags: [SANITY_TAG],
    })
    const posts = (data ?? []) as PostSummary[]
    if (posts.length) return { posts, fromSanity: true }
  } catch (err) {
    console.error('Sanity fetch failed for posts', err)
  }
  return { posts: defaultPosts, fromSanity: false }
})

export const getPost = cache(async (slug: string, stega: boolean = true): Promise<Post | null> => {
  const { fromSanity } = await getPosts(false)
  if (!fromSanity) return defaultPosts.find((p) => p.slug === slug) ?? null
  try {
    const { data } = await sanityFetch({
      query: `*[_type == "post" && slug.current == $slug][0]{${POST_FULL}}`,
      params: { slug },
      ...(stega ? {} : { stega: false }),
      tags: [SANITY_TAG],
    })
    return (data as Post | null) ?? null
  } catch (err) {
    console.error('Sanity fetch failed for post', slug, err)
    return defaultPosts.find((p) => p.slug === slug) ?? null
  }
})
