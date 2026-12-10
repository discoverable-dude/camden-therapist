'use server'
import { Resend } from 'resend'
import { getContact, getSettings } from '@/lib/content'

export type FormState = { status: 'idle' | 'ok' | 'error'; message: string; fields?: Record<string, string> }

const INTERESTS = ['Individual therapy', 'Couples therapy', 'Not sure yet']
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max)
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function sendEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = clean(formData.get('name'), 120)
  const phone = clean(formData.get('phone'), 40)
  const email = clean(formData.get('email'), 200)
  const interest = INTERESTS.includes(clean(formData.get('interest'), 40)) ? clean(formData.get('interest'), 40) : 'Not sure yet'
  const message = clean(formData.get('message'), 5000)
  const fields = { name, phone, email, interest, message }

  // Spam checks: hidden field must stay empty, and the form must not be submitted instantly.
  if (clean(formData.get('company'), 200)) return { status: 'ok', message: (await getContact()).successMessage }
  const started = Number(formData.get('started') || 0)
  if (started && Date.now() - started < 2500) return { status: 'error', message: 'Please try sending that again.', fields }

  if (!name || !phone || !email) return { status: 'error', message: 'Please fill in your name, phone number and email.', fields }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Please check your email address.', fields }
  if (!/^[\d\s+()-]{7,}$/.test(phone)) return { status: 'error', message: 'Please check your phone number.', fields }

  const [settings, contact] = await Promise.all([getSettings(), getContact()])
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set: enquiry not sent')
    return { status: 'error', message: `Sorry, the form isn't working right now. Please email ${settings.email} or call ${settings.phone}.`, fields }
  }

  const to = (process.env.CONTACT_TO_EMAIL || settings.email).split(',').map((s) => s.trim()).filter(Boolean)
  const from = process.env.CONTACT_FROM_EMAIL || 'Camden Therapist <onboarding@resend.dev>'
  const lines = [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email}`, `Interested in: ${interest}`, '', 'Message:', message || '(none)']

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `New enquiry from ${name} (${interest})`,
      text: lines.join('\n'),
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6">${lines
        .map((l) => (l ? escapeHtml(l) : '&nbsp;'))
        .join('<br>')}<p style="color:#666;font-size:13px">Sent from the contact form at camdentherapist.co.uk. Reply to this email to answer ${escapeHtml(name)} directly.</p></div>`,
    })
    if (error) throw new Error(error.message)
  } catch (err) {
    console.error('Resend failed', err)
    return { status: 'error', message: `Sorry, your message couldn't be sent. Please email ${settings.email} or call ${settings.phone}.`, fields }
  }

  return { status: 'ok', message: contact.successMessage }
}
