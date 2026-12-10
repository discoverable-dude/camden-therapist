import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, studioUrl } from './env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  // Stega (invisible edit markers) is only switched on in draft mode, for the Presentation tool.
  stega: { studioUrl },
})
