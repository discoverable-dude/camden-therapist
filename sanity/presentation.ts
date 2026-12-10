import { defineDocuments, defineLocations, type PresentationPluginOptions } from 'sanity/presentation'

const PAGES: Record<string, { title: string; href: string }> = {
  homePage: { title: 'Home', href: '/' },
  aboutPage: { title: 'About me', href: '/about-me' },
  individualTherapy: { title: 'Individual therapy', href: '/individual-therapy' },
  couplesTherapy: { title: 'Couples therapy', href: '/couples-therapy' },
  feesPage: { title: 'Fees & locations', href: '/fees-and-locations' },
  contactPage: { title: 'Contact', href: '/contact' },
  privacyPage: { title: 'Privacy notice', href: '/privacy-notice' },
}

const byId = defineLocations({
  select: { id: '_id' },
  resolve: (doc) => {
    const id = String(doc?.id ?? '').replace(/^drafts\./, '')
    return PAGES[id] ? { locations: [PAGES[id]] } : null
  },
})

export const resolve: PresentationPluginOptions['resolve'] = {
  // Opening a page in the preview opens its document in the editor.
  mainDocuments: defineDocuments(Object.entries(PAGES).map(([id, p]) => ({ route: p.href, filter: `_id == "${id}"` }))),
  // Shows "Used on" links at the top of each document.
  locations: {
    homePage: byId,
    aboutPage: byId,
    servicePage: byId,
    feesPage: byId,
    contactPage: byId,
    privacyPage: byId,
    siteSettings: defineLocations({
      message: 'Used on every page (fees, contact details, footer)',
      tone: 'positive',
      locations: Object.values(PAGES),
    }),
  },
}
