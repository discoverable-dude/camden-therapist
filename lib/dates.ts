import { stegaClean } from 'next-sanity'

export const formatDate = (iso: string) =>
  new Date(stegaClean(iso)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' })
