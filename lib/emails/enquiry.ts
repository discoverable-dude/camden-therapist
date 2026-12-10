// Branded "new enquiry" notification sent to Cordy. Table layout with inline styles so it
// renders the same in Gmail, Apple Mail and Outlook. Web fonts are unreliable in email,
// so headings use Georgia and body text uses the system sans-serif.

export type EnquiryEmailData = {
  name: string
  phone: string
  email: string
  interest: string
  message: string
  receivedAt: Date
  studioLink?: string | null
}

export const C = {
  oat: '#F8F5EF',
  sage50: '#EEF3EC',
  line: '#DCE3D8',
  ink: '#1F3329',
  muted: '#4E5F56',
  green: '#3D7A4B',
  cta: '#2F4B6E',
}
export const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
export const SERIF = "Georgia,'Times New Roman',serif"

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

// Base address for images and links in the email. Uses the live Vercel domain until the custom
// domain is connected, so the logo never points at the old WordPress site.
export function emailBaseUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return host ? `https://${host}` : process.env.NEXT_PUBLIC_SITE_URL || 'https://www.camdentherapist.co.uk'
}

export function renderEnquiryEmail(d: EnquiryEmailData) {
  const base = emailBaseUrl()
  const when = d.receivedAt.toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'full', timeStyle: 'short' })
  const firstName = d.name.split(/\s+/)[0] || d.name
  const telHref = 'tel:' + d.phone.replace(/[^\d+]/g, '')
  const replyHref = `mailto:${encodeURIComponent(d.email)}?subject=${encodeURIComponent('Re: your enquiry to Camden Therapist')}`

  const subject = `New enquiry from ${d.name} (${d.interest})`

  const row = (label: string, value: string) => `
    <tr>
      <td class="label" style="padding:10px 0;border-bottom:1px solid ${C.line};font:600 13px/1.4 ${SANS};color:${C.muted};width:130px;vertical-align:top">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid ${C.line};font:15px/1.5 ${SANS};color:${C.ink};vertical-align:top;word-break:break-word">${value}</td>
    </tr>`

  const message = d.message
    ? esc(d.message).replace(/\r?\n/g, '<br>')
    : `<span style="color:${C.muted}">No message left.</span>`

  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<style>
  @media only screen and (max-width:480px){
    .outer{padding:20px 10px !important}
    .card{padding:26px 20px 24px !important}
    .label{width:100px !important}
  }
</style>
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${C.oat};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(d.interest)} enquiry from ${esc(d.name)}. Reply directly to this email to answer them.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.oat}">
  <tr>
    <td class="outer" align="center" style="padding:32px 16px">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">
        <tr>
          <td align="center" style="padding:0 0 24px">
            <a href="${base}" style="text-decoration:none">
              <img src="${base}/images/camden-therapist-logo.png" width="180" height="58" alt="Camden Therapist" style="display:block;width:180px;height:auto;border:0">
            </a>
          </td>
        </tr>
        <tr>
          <td class="card" style="background:#ffffff;border-radius:16px;padding:36px 36px 32px">
            <h1 style="margin:0 0 6px;font:400 28px/1.25 ${SERIF};color:${C.ink}">New enquiry from ${esc(d.name)}</h1>
            <p style="margin:0 0 24px;font:14px/1.5 ${SANS};color:${C.muted}">${esc(when)}</p>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              ${row('Interested in', esc(d.interest))}
              ${row('Email', `<a href="mailto:${esc(d.email)}" style="color:${C.green};text-decoration:none">${esc(d.email)}</a>`)}
              ${row('Phone', `<a href="${esc(telHref)}" style="color:${C.green};text-decoration:none">${esc(d.phone)}</a>`)}
            </table>

            <p style="margin:24px 0 8px;font:600 13px/1.4 ${SANS};color:${C.muted}">Message</p>
            <div style="background:${C.sage50};border-radius:12px;padding:18px 20px;font:15px/1.6 ${SANS};color:${C.ink}">${message}</div>

            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0">
              <tr>
                <td style="border-radius:999px;background:${C.cta}">
                  <a href="${replyHref}" style="display:inline-block;padding:14px 26px;font:600 15px/1 ${SANS};color:#ffffff;text-decoration:none;border-radius:999px">Reply to ${esc(firstName)}</a>
                </td>
              </tr>
            </table>
            <p style="margin:16px 0 0;font:15px/1.5 ${SANS};color:${C.muted}">Or call ${esc(firstName)} on <a href="${esc(telHref)}" style="font-weight:600;color:${C.green};text-decoration:none">${esc(d.phone)}</a></p>
            ${
              d.studioLink
                ? `<p style="margin:24px 0 0;font:14px/1.5 ${SANS};color:${C.muted}">This enquiry is also saved in your website editor, where you can mark it as replied and add private notes. <a href="${esc(d.studioLink)}" style="color:${C.green}">Open in the editor</a></p>`
                : ''
            }
          </td>
        </tr>
        <tr>
          <td style="padding:20px 12px 0;font:12px/1.6 ${SANS};color:${C.muted};text-align:center">
            Sent from the contact form on the Camden Therapist website. Replying to this email goes straight to ${esc(d.name)}.<br>
            This email contains personal information. Please don't forward it.
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`

  const text = [
    `New website enquiry from ${d.name}`,
    when,
    '',
    `Interested in: ${d.interest}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    '',
    'Message:',
    d.message || '(No message left.)',
    '',
    `Reply to this email to answer ${d.name} directly.`,
    d.studioLink ? `Saved in your website editor: ${d.studioLink}` : '',
    '',
    "This email contains personal information. Please don't forward it.",
  ]
    .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
    .join('\n')

  return { subject, html, text }
}
