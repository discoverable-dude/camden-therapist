import 'server-only'
import { defineLive } from 'next-sanity/live'
import { client } from './client'

// Viewer (read-only) token. Lets draft mode show unpublished changes in the Presentation tool.
// It is only sent to the browser while draft mode is on, so it must never have write access.
const token = process.env.SANITY_API_READ_TOKEN

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token || false,
  browserToken: token || false,
})
