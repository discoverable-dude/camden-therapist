import 'server-only'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from './env'

// Editor token, server-side only. Used to save contact form enquiries.
const token = process.env.SANITY_API_WRITE_TOKEN

export const writeClient = token
  ? createClient({ projectId, dataset, apiVersion, token, useCdn: false, perspective: 'published' })
  : null
