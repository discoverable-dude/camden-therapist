import type { StructureResolver } from 'sanity/structure'

// Every page is a single fixed document, so editors can't create duplicates or delete pages.
const single = (S: Parameters<StructureResolver>[0], id: string, type: string, title: string) =>
  S.listItem().title(title).id(id).child(S.document().schemaType(type).documentId(id).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website')
    .items([
      S.listItem()
        .title('Enquiries')
        .id('enquiries')
        .child(
          S.documentTypeList('enquiry')
            .title('Enquiries')
            .defaultOrdering([{ field: 'submittedAt', direction: 'desc' }]),
        ),
      S.divider(),
      single(S, 'homePage', 'homePage', 'Home'),
      single(S, 'aboutPage', 'aboutPage', 'About me'),
      single(S, 'individualTherapy', 'servicePage', 'Individual therapy'),
      single(S, 'couplesTherapy', 'servicePage', 'Couples therapy'),
      single(S, 'feesPage', 'feesPage', 'Fees & locations'),
      single(S, 'contactPage', 'contactPage', 'Contact'),
      single(S, 'privacyPage', 'privacyPage', 'Privacy notice'),
      S.listItem()
        .title('Blog posts')
        .id('posts')
        .child(S.documentTypeList('post').title('Blog posts').defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])),
      S.divider(),
      single(S, 'siteSettings', 'siteSettings', 'Site settings (fees, contact details)'),
    ])

// Enquiries only come from the contact form, so they can't be created in the Studio either.
export const NO_CREATE_TYPES = new Set(['enquiry'])

export const SINGLETON_TYPES = new Set(['siteSettings', 'homePage', 'aboutPage', 'servicePage', 'feesPage', 'contactPage', 'privacyPage'])
