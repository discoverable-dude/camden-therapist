export type Img = { src: string; alt: string; w: number; h: number }

export type Seo = { title: string; description: string }

export type IconName =
  | 'shield'
  | 'heart'
  | 'pin'
  | 'screen'
  | 'wave'
  | 'leaf'
  | 'chat'
  | 'split'

export type SiteSettings = {
  siteName: string
  email: string
  phone: string
  individualFee: number
  couplesFee: number
  bupaNote: string
  trustPoints: { icon: IconName; text: string }[]
  ctaHeading: string
  ctaText: string
  footerText: string
  bacpBadge: Img
}

export type HomePage = {
  seo: Seo
  heroHeading: string
  heroText: string
  heroImage: Img
  servicesHeading: string
  servicesIntro: string
  individualCard: { title: string; text: string; image: Img; linkLabel: string }
  couplesCard: { title: string; text: string; image: Img; linkLabel: string }
  specialismHeading: string
  specialismText: string
  specialismTags: string[]
  specialismImage: Img
  aboutHeading: string
  aboutText: string[]
  aboutImage: Img
}

export type AboutPage = {
  seo: Seo
  heading: string
  intro: string[]
  image: Img
  approachHeading: string
  approachText: string[]
  expectHeading: string
  expectIntro: string
  steps: { title: string; text: string }[]
  qualificationsHeading: string
  qualifications: { title: string; institution: string }[]
  accreditationText: string
}

export type ServicePage = {
  seo: Seo
  heading: string
  intro: string
  image: Img
  bodyHeading: string
  body: string[]
  listHeading: string
  listIntro?: string
  listItems: { title: string; icon: IconName; points?: string[]; text?: string }[]
  listFootnote?: string
  sessionHeading: string
  sessionNote: string
  sideHeading: string
  sideText: string
  sideLinkLabel: string
  sideLinkHref: string
}

export type FeesPage = {
  seo: Seo
  heading: string
  intro: string
  image: Img
  feesHeading: string
  locationsHeading: string
  locations: { title: string; icon: IconName; text: string }[]
  faqHeading: string
  faqs: { question: string; answer: string }[]
}

export type ContactPage = {
  seo: Seo
  heading: string
  intro: string
  formNote: string
  successMessage: string
  autoReply: {
    enabled: boolean
    subject: string
    // Each paragraph may use {firstName} and {phone}
    paragraphs: string[]
    signOff: string
  }
}

export type PrivacyBlock = { style: 'normal' | 'h2'; text: string }

export type PrivacyPage = {
  seo: Seo
  heading: string
  body: PrivacyBlock[]
}

// Portable Text as stored in Sanity. Images in the body use the same {src, alt, w, h} shape as
// the rest of the site, plus an optional caption.
export type PostBodyBlock =
  | { _type: 'block'; _key: string; style?: string; listItem?: string; level?: number; markDefs?: { _key: string; _type: string; href?: string }[]; children: { _type: 'span'; _key: string; text: string; marks?: string[] }[] }
  | ({ _type: 'image'; _key: string; caption?: string | null } & Img)

export type Post = {
  title: string
  slug: string
  seoTitle?: string | null
  description: string
  publishedAt: string
  body: PostBodyBlock[]
}

export type PostSummary = Pick<Post, 'title' | 'slug' | 'description' | 'publishedAt'>
