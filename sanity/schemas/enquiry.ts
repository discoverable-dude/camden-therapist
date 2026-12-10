import { defineField, defineType } from 'sanity'

// Contact form submissions. Saved with an ID like "enquiry.<uuid>": Sanity never returns documents
// with a dot in their ID to logged-out requests, so enquiries stay private even though the
// dataset is public.
export const enquiry = defineType({
  name: 'enquiry',
  title: 'Enquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['New', 'Replied', 'Closed'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'New',
    }),
    defineField({ name: 'name', title: 'Name', type: 'string', readOnly: true }),
    defineField({ name: 'email', title: 'Email', type: 'string', readOnly: true }),
    defineField({ name: 'phone', title: 'Phone', type: 'string', readOnly: true }),
    defineField({ name: 'interest', title: 'Interested in', type: 'string', readOnly: true }),
    defineField({ name: 'message', title: 'Message', type: 'text', rows: 8, readOnly: true }),
    defineField({ name: 'submittedAt', title: 'Received', type: 'datetime', readOnly: true }),
    defineField({ name: 'emailSent', title: 'Email notification sent', type: 'boolean', readOnly: true }),
    defineField({ name: 'notes', title: 'Private notes', type: 'text', rows: 4 }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'submittedAt', direction: 'desc' }] }],
  preview: {
    select: { name: 'name', interest: 'interest', status: 'status', at: 'submittedAt' },
    prepare: ({ name, interest, status, at }) => ({
      title: `${status === 'New' ? '● ' : ''}${name || 'Unnamed enquiry'}`,
      subtitle: [interest, at ? new Date(at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : null, status]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
