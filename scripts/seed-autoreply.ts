/**
 * Adds the default auto-reply wording to the Contact page in Sanity, so it shows in the Studio
 * ready to edit. Only fills fields that are empty: it never overwrites wording that's been changed.
 * Run once:  npm run seed:autoreply
 */
import { getCliClient } from 'sanity/cli'
import { defaultContact } from '../lib/defaults'

const client = getCliClient({ apiVersion: '2026-12-01' })

async function main() {
  const { autoReply } = defaultContact
  const res = await client
    .patch('contactPage')
    .setIfMissing({ autoReply: {} })
    .setIfMissing({
      'autoReply.enabled': autoReply.enabled,
      'autoReply.subject': autoReply.subject,
      'autoReply.paragraphs': autoReply.paragraphs,
      'autoReply.signOff': autoReply.signOff,
    })
    .commit()
  console.log('Auto-reply wording added to', res._id)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
