'use client'
import Link from 'next/link'
import { useActionState, useEffect, useState } from 'react'
import { sendEnquiry, type FormState } from './actions'

const INTERESTS = ['Individual therapy', 'Couples therapy', 'Not sure yet']

export function ContactForm({ note }: { note: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendEnquiry, { status: 'idle', message: '' })
  const [started, setStarted] = useState('')
  useEffect(() => setStarted(String(Date.now())), [])
  const f = state.fields ?? {}

  if (state.status === 'ok') {
    return (
      <div className="form-card" role="status">
        <h2 style={{ fontSize: '1.6rem' }}>Message sent</h2>
        <p>{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate={false}>
      <div className="row2">
        <div className="field"><label htmlFor="name">Name <span className="req">*</span></label><input id="name" name="name" autoComplete="name" required defaultValue={f.name} /></div>
        <div className="field"><label htmlFor="phone">Phone <span className="req">*</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" required defaultValue={f.phone} /></div>
      </div>
      <div className="field"><label htmlFor="email">Email <span className="req">*</span></label><input id="email" name="email" type="email" autoComplete="email" required defaultValue={f.email} /></div>
      <fieldset className="field" style={{ border: 0, padding: 0, margin: '0 0 20px' }}>
        <legend style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>I&apos;m interested in</legend>
        <div className="choice">
          {INTERESTS.map((i, n) => (
            <label key={i}><input type="radio" name="interest" value={i} defaultChecked={f.interest ? f.interest === i : n === 0} /> {i}</label>
          ))}
        </div>
      </fieldset>
      <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" placeholder="A little about what's brought you to therapy, if you'd like to share it" defaultValue={f.message} /></div>
      <div className="hp" aria-hidden="true"><label htmlFor="company">Company</label><input id="company" name="company" tabIndex={-1} autoComplete="off" /></div>
      <input type="hidden" name="started" value={started} />
      <button className="btn btn-cta" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send message'}</button>
      {state.status === 'error' ? <p className="form-status err" role="alert">{state.message}</p> : null}
      <p className="formnote">{note} See the <Link href="/privacy-notice">privacy notice</Link>.</p>
    </form>
  )
}
