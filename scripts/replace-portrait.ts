/**
 * Uploads public/images/cordy-griffiths-portrait.jpg to Sanity and uses it for the
 * About me photo on the home page and the About me page, keeping the existing alt text.
 * Run:  npm run replace:portrait
 */
import { createReadStream } from 'node:fs'
import { join } from 'node:path'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2026-12-01' })

async function main() {
  const asset = await client.assets.upload('image', createReadStream(join(process.cwd(), 'public/images/cordy-griffiths-portrait.jpg')), {
    filename: 'cordy-griffiths-portrait.jpg',
  })
  const ref = { _type: 'reference', _ref: asset._id }
  await client
    .transaction()
    .patch('homePage', (p) => p.set({ 'aboutImage.asset': ref }).unset(['aboutImage.hotspot', 'aboutImage.crop']))
    .patch('aboutPage', (p) => p.set({ 'image.asset': ref }).unset(['image.hotspot', 'image.crop']))
    .commit()
  console.log('Portrait updated on Home and About me:', asset._id)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
