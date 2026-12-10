import { defineField } from 'sanity'

export const ICON_OPTIONS = [
  { title: 'Shield', value: 'shield' },
  { title: 'Heart', value: 'heart' },
  { title: 'Location pin', value: 'pin' },
  { title: 'Screen (online)', value: 'screen' },
  { title: 'Wave', value: 'wave' },
  { title: 'Leaf', value: 'leaf' },
  { title: 'Speech bubble', value: 'chat' },
  { title: 'Paths (separation)', value: 'split' },
]

export const seoField = defineField({
  name: 'seo',
  title: 'Search engine settings',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'title',
      title: 'Page title (shown in Google)',
      type: 'string',
      description: 'Around 50 to 60 characters. "| Camden Therapist" is added automatically.',
      validation: (r) => r.max(70).warning('Long titles get cut off in search results'),
    }),
    defineField({
      name: 'description',
      title: 'Description (shown in Google)',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(170).warning('Aim for 120 to 160 characters'),
    }),
  ],
})

export const imageField = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'image',
    description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Image description',
        type: 'string',
        description: 'Describe the image for people using screen readers, and for Google.',
        validation: (r) => r.required(),
      }),
    ],
  })

export const paragraphs = (name: string, title: string) =>
  defineField({ name, title, type: 'array', of: [{ type: 'text', rows: 4 }] })

export const str = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: 'string', description })

export const txt = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: 'text', rows: 3, description })

export const iconField = defineField({
  name: 'icon',
  title: 'Icon',
  type: 'string',
  options: { list: ICON_OPTIONS },
})
