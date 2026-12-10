/**
 * Loads the approved launch content (lib/defaults.ts) and images into Sanity.
 * Run once after creating the Sanity project:  npm run seed
 * Uses your Sanity login (sanity login), so no API token is needed.
 * Safe to re-run: documents are replaced with the launch content, so don't run it
 * after the client has started editing.
 */
import { createReadStream } from 'node:fs'
import { basename, join } from 'node:path'
import { getCliClient } from 'sanity/cli'
import {
  defaultAbout,
  defaultContact,
  defaultCouples,
  defaultFees,
  defaultHome,
  defaultIndividual,
  defaultPrivacy,
  defaultSettings,
} from '../lib/defaults'

const client = getCliClient({ apiVersion: '2026-12-01' })
const uploaded = new Map<string, string>()
let keyN = 0
const key = () => `k${(keyN++).toString(36)}${Math.random().toString(36).slice(2, 7)}`

async function upload(src: string) {
  if (!uploaded.has(src)) {
    const asset = await client.assets.upload('image', createReadStream(join(process.cwd(), 'public', src)), { filename: basename(src) })
    uploaded.set(src, asset._id)
    console.log('Uploaded', src)
  }
  return uploaded.get(src)!
}

// Turn {src, alt, w, h} into Sanity image fields, and give array items the _key Sanity needs.
async function toSanity(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    return Promise.all(
      value.map(async (v) => {
        const out = await toSanity(v)
        return out && typeof out === 'object' && !Array.isArray(out) ? { _key: key(), ...out } : out
      }),
    )
  }
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>
    if (typeof obj.src === 'string' && typeof obj.alt === 'string') {
      return { _type: 'image', alt: obj.alt, asset: { _type: 'reference', _ref: await upload(obj.src) } }
    }
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(obj)) out[k] = await toSanity(v)
    return out
  }
  return value
}

async function main() {
  const docs: [string, string, object][] = [
    ['siteSettings', 'siteSettings', defaultSettings],
    ['homePage', 'homePage', defaultHome],
    ['aboutPage', 'aboutPage', defaultAbout],
    ['individualTherapy', 'servicePage', defaultIndividual],
    ['couplesTherapy', 'servicePage', defaultCouples],
    ['feesPage', 'feesPage', defaultFees],
    ['contactPage', 'contactPage', defaultContact],
  ]
  const tx = client.transaction()
  for (const [id, type, data] of docs) {
    tx.createOrReplace({ _id: id, _type: type, ...((await toSanity(data)) as object) })
  }
  const { body, ...privacyRest } = defaultPrivacy
  tx.createOrReplace({
    _id: 'privacyPage',
    _type: 'privacyPage',
    ...privacyRest,
    body: body.map((b) => ({
      _type: 'block',
      _key: key(),
      style: b.style,
      markDefs: [],
      children: [{ _type: 'span', _key: key(), text: b.text, marks: [] }],
    })),
  })
  await tx.commit()
  console.log('Seeded', docs.length + 1, 'documents')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
