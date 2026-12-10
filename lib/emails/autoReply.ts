// Automatic acknowledgement sent to the person who used the contact form.
// Wording comes from Sanity (Contact page > Auto-reply email). It never repeats their message,
// so nothing sensitive is sent back to an inbox someone else might read.
import { C, emailBaseUrl, esc, SANS } from './enquiry'

export type AutoReplyContent = { subject: string; paragraphs: string[]; signOff: string }

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m)

export function renderAutoReply(content: AutoReplyContent, vars: { firstName: string; phone: string }) {
  const base = emailBaseUrl()
  const paragraphs = content.paragraphs.map((p) => fill(p, vars).trim()).filter(Boolean)
  const signOff = fill(content.signOff, vars).trim().split(/\r?\n/)
  const subject = fill(content.subject, vars)
  const tel = 'tel:' + vars.phone.replace(/[^\d+]/g, '')

  // Make the phone number tappable wherever it appears.
  const linkPhone = (html: string) =>
    vars.phone ? html.split(esc(vars.phone)).join(`<a href="${tel}" style="color:${C.green};font-weight:600;text-decoration:none;white-space:nowrap">${esc(vars.phone)}</a>`) : html

  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(subject)}</title>
<style>
  @media only screen and (max-width:480px){
    .outer{padding:20px 10px !important}
    .card{padding:26px 20px 24px !important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.oat};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(paragraphs[1] ?? paragraphs[0] ?? '')}</div>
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
          <td class="card" style="background:#ffffff;border-radius:16px;padding:36px 36px 32px;font:16px/1.65 ${SANS};color:${C.ink}">
            ${paragraphs.map((p) => `<p style="margin:0 0 16px">${linkPhone(esc(p))}</p>`).join('\n            ')}
            <p style="margin:24px 0 0">${signOff.map((l) => esc(l)).join('<br>')}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 12px 0;font:12px/1.6 ${SANS};color:${C.muted};text-align:center">
            You're receiving this because you contacted Camden Therapist through the website.<br>
            <a href="${base}" style="color:${C.muted}">camdentherapist.co.uk</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`

  const text = [
    ...paragraphs.flatMap((p) => [p, '']),
    ...signOff,
    '',
    "You're receiving this because you contacted Camden Therapist through the website.",
  ].join('\n')

  return { subject, html, text }
}
