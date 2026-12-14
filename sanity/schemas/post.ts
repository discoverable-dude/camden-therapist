import { defineArrayMember, defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Page address',
      description: 'The end of the web address, e.g. coping-with-anxiety. Avoid changing it after publishing.',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'publishedAt', title: 'Published', type: 'datetime', validation: (r) => r.required() }),
    defineField({
      name: 'description',
      title: 'Summary',
      description: 'Shown on the blog page and in Google. Around 120 to 160 characters.',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(200),
    }),
    defineField({
      name: 'seoTitle',
      title: 'Google title (optional)',
      description: 'Only if it should differ from the title. "| Camden Therapist" is added automatically.',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Post',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Paragraph', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullets', value: 'bullet' },
            { title: 'Numbers', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Link to',
                    description: 'A full web address, a page on this site such as /contact, or mailto:you@example.com',
                    type: 'string',
                    validation: (r) => r.required(),
                  }),
                ],
              }),
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Image description', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'caption', title: 'Caption (optional)', type: 'string' }),
          ],
        }),
      ],
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'publishedAt' },
    prepare: ({ title, date }) => ({ title, subtitle: date ? new Date(date).toLocaleDateString('en-GB', { dateStyle: 'medium' }) : 'Not dated' }),
  },
})
