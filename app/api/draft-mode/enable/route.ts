import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { client } from '@/sanity/client'

// Called by the Presentation tool to switch the preview into draft mode.
export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: process.env.SANITY_API_READ_TOKEN }),
})
