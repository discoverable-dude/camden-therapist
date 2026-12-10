import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

// Sanity webhook: publishes show on the site straight away instead of within 60 seconds.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ message: 'Revalidation not configured' }, { status: 500 })
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret)
  if (!isValidSignature) return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
  revalidateTag('sanity', 'max')
  return NextResponse.json({ revalidated: true, type: body?._type ?? null })
}
