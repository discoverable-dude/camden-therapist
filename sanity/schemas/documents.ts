import { defineArrayMember, defineField, defineType } from 'sanity'
import { enquiry } from './enquiry'
import { post } from './post'
import { iconField, imageField, paragraphs, seoField, str, txt } from './fields'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    str('siteName', 'Site name'),
    str('email', 'Email address', 'Shown on the site. Contact form enquiries are sent here unless set otherwise in Vercel.'),
    str('phone', 'Phone number'),
    defineField({ name: 'individualFee', title: 'Individual session fee (£)', type: 'number', description: 'Updates every page that shows fees.' }),
    defineField({ name: 'couplesFee', title: 'Couples session fee (£)', type: 'number', description: 'Updates every page that shows fees.' }),
    txt('bupaNote', 'BUPA note'),
    defineField({
      name: 'trustPoints',
      title: 'Trust points (under the home page heading)',
      type: 'array',
      validation: (r) => r.max(4),
      of: [defineArrayMember({ type: 'object', fields: [iconField, str('text', 'Text')], preview: { select: { title: 'text' } } })],
    }),
    str('ctaHeading', '"Ready to talk?" box heading'),
    txt('ctaText', '"Ready to talk?" box text'),
    txt('footerText', 'Footer text'),
    imageField('bacpBadge', 'BACP badge'),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})

const card = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [str('title', 'Title'), txt('text', 'Text'), imageField('image', 'Image'), str('linkLabel', 'Link text')],
  })

export const homePage = defineType({
  name: 'homePage',
  title: 'Home',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Top of page', default: true },
    { name: 'services', title: 'Services' },
    { name: 'specialism', title: 'Specialisms' },
    { name: 'about', title: 'About' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    { ...seoField, group: 'seo' },
    { ...str('heroHeading', 'Main heading'), group: 'hero' },
    { ...txt('heroText', 'Intro text'), group: 'hero' },
    { ...imageField('heroImage', 'Photo'), group: 'hero' },
    { ...str('servicesHeading', 'Heading'), group: 'services' },
    { ...txt('servicesIntro', 'Intro'), group: 'services' },
    { ...card('individualCard', 'Individual therapy card'), group: 'services' },
    { ...card('couplesCard', 'Couples therapy card'), group: 'services' },
    { ...str('specialismHeading', 'Heading'), group: 'specialism' },
    { ...txt('specialismText', 'Text'), group: 'specialism' },
    { ...defineField({ name: 'specialismTags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }), group: 'specialism' },
    { ...imageField('specialismImage', 'Image'), group: 'specialism' },
    { ...str('aboutHeading', 'Heading'), group: 'about' },
    { ...paragraphs('aboutText', 'Paragraphs'), group: 'about' },
    { ...imageField('aboutImage', 'Photo'), group: 'about' },
  ],
  preview: { prepare: () => ({ title: 'Home' }) },
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About me',
  type: 'document',
  fields: [
    seoField,
    str('heading', 'Main heading'),
    paragraphs('intro', 'Intro paragraphs'),
    imageField('image', 'Photo'),
    str('approachHeading', 'Approach heading'),
    paragraphs('approachText', 'Approach paragraphs'),
    str('expectHeading', '"What to expect" heading'),
    txt('expectIntro', '"What to expect" intro'),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [str('title', 'Title'), txt('text', 'Text')] })],
    }),
    str('qualificationsHeading', 'Qualifications heading'),
    defineField({
      name: 'qualifications',
      title: 'Qualifications',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [str('title', 'Qualification'), str('institution', 'Where')],
          preview: { select: { title: 'title', subtitle: 'institution' } },
        }),
      ],
    }),
    txt('accreditationText', 'Text next to the BACP badge'),
  ],
  preview: { prepare: () => ({ title: 'About me' }) },
})

export const servicePage = defineType({
  name: 'servicePage',
  title: 'Therapy page',
  type: 'document',
  fields: [
    seoField,
    str('heading', 'Main heading'),
    txt('intro', 'Intro'),
    imageField('image', 'Image'),
    str('bodyHeading', 'Main section heading'),
    paragraphs('body', 'Main section paragraphs'),
    str('listHeading', 'List section heading'),
    txt('listIntro', 'List section intro (optional)'),
    defineField({
      name: 'listItems',
      title: 'List items',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            str('title', 'Title'),
            iconField,
            defineField({ name: 'points', title: 'Bullet points (optional)', type: 'array', of: [{ type: 'string' }] }),
            txt('text', 'Text (optional, used instead of bullet points)'),
          ],
          preview: { select: { title: 'title' } },
        }),
      ],
    }),
    txt('listFootnote', 'Note under the list (optional)'),
    str('sessionHeading', 'Fee box heading'),
    txt('sessionNote', 'Fee box note'),
    str('sideHeading', 'Second box heading'),
    txt('sideText', 'Second box text'),
    str('sideLinkLabel', 'Second box link text'),
    str('sideLinkHref', 'Second box link', 'A page address, e.g. /contact'),
  ],
  preview: { select: { title: 'heading' } },
})

export const feesPage = defineType({
  name: 'feesPage',
  title: 'Fees & locations',
  type: 'document',
  fields: [
    seoField,
    str('heading', 'Main heading'),
    txt('intro', 'Intro'),
    imageField('image', 'Image'),
    str('feesHeading', 'Fees heading', 'The fees themselves are set in Site settings.'),
    str('locationsHeading', 'Locations heading'),
    defineField({
      name: 'locations',
      title: 'Locations',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [str('title', 'Title'), iconField, txt('text', 'Text')] })],
    }),
    str('faqHeading', 'Questions heading'),
    defineField({
      name: 'faqs',
      title: 'Questions',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [str('question', 'Question'), txt('answer', 'Answer')],
          preview: { select: { title: 'question' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Fees & locations' }) },
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  fields: [
    { ...seoField, group: 'page' },
    { ...str('heading', 'Main heading'), group: 'page' },
    { ...txt('intro', 'Intro'), group: 'page' },
    { ...txt('formNote', 'Note under the form'), group: 'page' },
    { ...txt('successMessage', 'Message shown after sending'), group: 'page' },
    defineField({
      name: 'autoReply',
      title: 'Auto-reply email',
      description: 'Sent automatically to everyone who uses the contact form. It never repeats their message.',
      type: 'object',
      group: 'autoReply',
      fields: [
        defineField({ name: 'enabled', title: 'Send the auto-reply', type: 'boolean', initialValue: true }),
        defineField({ name: 'subject', title: 'Subject line', type: 'string', validation: (r) => r.max(90) }),
        defineField({
          name: 'paragraphs',
          title: 'Email text',
          description: 'One box per paragraph. {firstName} becomes their first name; {phone} becomes the phone number in Site settings.',
          type: 'array',
          of: [{ type: 'text', rows: 3 }],
        }),
        defineField({ name: 'signOff', title: 'Sign-off', description: 'Each line on its own line.', type: 'text', rows: 4 }),
      ],
    }),
  ],
  groups: [
    { name: 'page', title: 'Page', default: true },
    { name: 'autoReply', title: 'Auto-reply email' },
  ],
  preview: { prepare: () => ({ title: 'Contact' }) },
})

export const privacyPage = defineType({
  name: 'privacyPage',
  title: 'Privacy notice',
  type: 'document',
  fields: [
    seoField,
    str('heading', 'Main heading'),
    defineField({
      name: 'body',
      title: 'Notice',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Paragraph', value: 'normal' },
            { title: 'Heading', value: 'h2' },
          ],
          lists: [],
          marks: { decorators: [], annotations: [] },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Privacy notice' }) },
})

export const schemaTypes = [enquiry, post, siteSettings, homePage, aboutPage, servicePage, feesPage, contactPage, privacyPage]
