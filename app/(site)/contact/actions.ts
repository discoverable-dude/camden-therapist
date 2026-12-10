'use server'
import { randomUUID } from 'node:crypto'
import { Resend } from 'resend'
import { getContact, getSettings } from '@/lib/content'
import { SITE_URL } from '@/lib/site'
import { writeClient } from '@/sanity/writeClient'

export type FormState = { status: 'idle' | 'ok' | 'error'; message: string; fields?: Record<string, string> }

const INTERESTS = ['Individual therapy', 'Couples therapy', 'Not sure yet']
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max)
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

type Enquiry = { name: string; phone: string; email: string; interest: string; message: string }

// Saves the enquiry in Sanity under a dotted ID ("enquiry.<uuid>"), which Sanity keeps private
// from logged-out requests even though the dataset is public. Returns the ID, or null if not saved.
async function saveEnquiry(e: Enquiry): Promise<string | null> {
  if (!writeClient) {
    console.error('SANITY_API_WRITE_TOKEN is not set: enquiry not saved')
    return null
  }
  try {
    const doc = await writeClient.create({
      _id: `enquiry.${randomUUID()}`,
      _type: 'enquiry',
      ...e,
      status: 'New',
      submittedAt: new Date().toISOString(),
      emailSent: false,
    })
    return doc._id
  } catch (err) {
    console.error('Saving enquiry to Sanity failed', err)
    return null
  }
}

async function emailEnquiry(e: Enquiry, toDefault: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set: enquiry email not sent')
    return false
  }
  const to = (process.env.CONTACT_TO_EMAIL || toDefault).split(',').map((s) => s.trim()).filter(Boolean)
  const from = process.env.CONTACT_FROM_EMAIL || 'Camden Therapist <onboarding@resend.dev>'
  const lines = [`Name: ${e.name}`, `Phone: ${e.phone}`, `Email: ${e.email}`, `Interested in: ${e.interest}`, '', 'Message:', e.message || '(none)']
  const footer = `Sent from the contact form at camdentherapist.co.uk. Reply to this email to answer ${e.name} directly. All enquiries are also saved in the website editor: ${SITE_URL}/studio`
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: e.email,
      subject: `New enquiry from ${e.name} (${e.interest})`,
      text: [...lines, '', footer].join('\n'),
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6">${lines
        .map((l) => (l ? escapeHtml(l) : '&nbsp;'))
        .join('<br>')}<p style="color:#666;font-size:13px">${escapeHtml(footer)}</p></div>`,
    })
    if (error) throw new Error(error.message)
    return true
  } catch (err) {
    console.error('Resend failed', err)
    return false
  }
}

export async function sendEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = clean(formData.get('name'), 120)
  const phone = clean(formData.get('phone'), 40)
  const email = clean(formData.get('email'), 200)
  const interest = INTERESTS.includes(clean(formData.get('interest'), 40)) ? clean(formData.get('interest'), 40) : 'Not sure yet'
  const message = clean(formData.get('message'), 5000)
  const fields = { name, phone, email, interest, message }

  // Spam checks: hidden field must stay empty, and the form must not be submitted instantly.
  if (clean(formData.get('company'), 200)) return { status: 'ok', message: (await getContact(false)).successMessage }
  const started = Number(formData.get('started') || 0)
  if (started && Date.now() - started < 2500) return { status: 'error', message: 'Please try sending that again.', fields }

  if (!name || !phone || !email) return { status: 'error', message: 'Please fill in your name, phone number and email.', fields }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Please check your email address.', fields }
  if (!/^[\d\s+()-]{7,}$/.test(phone)) return { status: 'error', message: 'Please check your phone number.', fields }

  const [settings, contact] = await Promise.all([getSettings(false), getContact(false)])
  const enquiry = { name, phone, email, interest, message }

  // Save first so the enquiry is never lost, then email. Either one succeeding counts as received.
  const savedId = await saveEnquiry(enquiry)
  const emailed = await emailEnquiry(enquiry, settings.email)
  if (savedId && emailed) {
    await writeClient!.patch(savedId).set({ emailSent: true }).commit().catch((err) => console.error('Could not mark enquiry as emailed', err))
  }

  if (!savedId && !emailed) {
    return { status: 'error', message: `Sorry, your message couldn't be sent. Please email ${settings.email} or call ${settings.phone}.`, fields }
  }
  return { status: 'ok', message: contact.successMessage }
}
