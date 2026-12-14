/**
 * Go-live content: loads the three migrated blog posts (with their image) and the updated
 * privacy notice into Sanity.
 * Run once:  npm run seed:launch
 * Safe to re-run: posts are created with fixed IDs, so they're replaced, not duplicated. The
 * privacy notice is overwritten with the version in lib/privacy-default.json.
 */
import { createReadStream } from 'node:fs'
import { basename, join } from 'node:path'
import { getCliClient } from 'sanity/cli'
import posts from '../lib/posts-default.json'
import privacy from '../lib/privacy-default.json'

const client = getCliClient({ apiVersion: '2026-12-01' })
let n = 0
const key = () => `k${(n++).toString(36)}${Math.random().toString(36).slice(2, 7)}`
const uploaded = new Map<string, string>()

async function upload(src: string) {
  if (!uploaded.has(src)) {
    const asset = await client.assets.upload('image', createReadStream(join(process.cwd(), 'public', src)), { filename: basename(src) })
    uploaded.set(src, asset._id)
    console.log('Uploaded', src)
  }
  return uploaded.get(src)!
}

type Block = Record<string, unknown> & { _type: string; _key?: string; src?: string; alt?: string; caption?: string | null }

async function main() {
  const tx = client.transaction()
  for (const p of posts as unknown as { title: string; slug: string; seoTitle?: string | null; description: string; publishedAt: string; body: Block[] }[]) {
    const body = await Promise.all(
      p.body.map(async (b) =>
        b._type === 'image'
          ? { _type: 'image', _key: b._key ?? key(), alt: b.alt ?? '', caption: b.caption ?? undefined, asset: { _type: 'reference', _ref: await upload(b.src!) } }
          : b,
      ),
    )
    tx.createOrReplace({
      _id: `post-${p.slug}`,
      _type: 'post',
      title: p.title,
      slug: { _type: 'slug', current: p.slug },
      ...(p.seoTitle ? { seoTitle: p.seoTitle } : {}),
      description: p.description,
      publishedAt: p.publishedAt,
      body,
    })
  }
  tx.patch('privacyPage', (patch) =>
    patch.set({
      body: (privacy as { style: string; text: string }[]).map((b) => ({
        _type: 'block',
        _key: key(),
        style: b.style,
        markDefs: [],
        children: [{ _type: 'span', _key: key(), text: b.text, marks: [] }],
      })),
    }),
  )
  await tx.commit()
  console.log(`Loaded ${posts.length} blog posts and the updated privacy notice`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
