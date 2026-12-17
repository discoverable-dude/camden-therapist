import { revalidatePath, revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { SANITY_TAG } from '@/lib/content'

// Sanity webhook (sanity.io/manage > API > Webhooks), fired when content is published.
// Expires all cached Sanity content and every page straight away, so the next visitor gets the
// new version. Without this, pages only refresh while someone happens to have the site open.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ message: 'Revalidation not configured' }, { status: 500 })
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true)
  if (!isValidSignature) return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
  revalidateTag(SANITY_TAG, { expire: 0 })
  revalidatePath('/', 'layout')
  return NextResponse.json({ revalidated: true, type: body?._type ?? null, at: new Date().toISOString() })
}
