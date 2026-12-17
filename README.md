# Camden Therapist

Website for Cordy Griffiths (camdentherapist.co.uk). Built from the approved v3 design.

- **Next.js 16** (App Router, server-rendered React Server Components)
- **Sanity** CMS, with the editor embedded at `/studio`
- **Resend** for contact form emails
- Hosted on **Vercel**, deployed from GitHub

## Pages

| URL | Content in Sanity |
|---|---|
| `/` | Home |
| `/about-me` | About me |
| `/individual-therapy` | Individual therapy |
| `/couples-therapy` | Couples therapy |
| `/fees-and-locations` | Fees & locations |
| `/contact` | Contact (form sends via Resend) |
| `/blog`, `/blog/[slug]` | Blog posts (migrated from WordPress; old URLs redirect) |
| `/privacy-notice` | Privacy notice (same URL as the old WordPress site) |
| `/studio` | Sanity Studio for editing |

Fees, phone, email, the trust points and the "Ready to talk?" box live in **Site settings**, so changing a fee there updates every page.

## How content loads

Pages are rendered on the server and cached. **The Sanity webhook is required:** when content is published it calls `/api/revalidate`, which expires every cached page so the change is live within a few seconds. (Sanity Live in the layout also refreshes pages, but only while someone has the site open, so on its own it leaves pages stale.)

If Sanity isn't configured, or a field is left empty, the site falls back to the approved launch content in `lib/defaults.ts`. The site can be built and previewed before Sanity exists, and a blank field never breaks a page.

## Editing

- **Visual editor** (Presentation tool, the first tab in `/studio`): shows the site with click-to-edit overlays and live previews of unpublished changes. Needs `SANITY_API_READ_TOKEN`.
- **Structure**: every page as a form, plus Site settings and Enquiries.

## Enquiries

Contact form submissions are saved in Sanity (Studio > Enquiries) and emailed through Resend. Each one is saved first, so it isn't lost if the email fails. Enquiries are created with IDs like `enquiry.<uuid>`. Sanity doesn't return documents with a dot in their ID to logged-out requests, so they stay private even though the dataset is public. Editors can mark each one New, Replied or Closed, add private notes, and delete old enquiries. Saving needs `SANITY_API_WRITE_TOKEN`.

Cordy gets a branded notification for each enquiry (`lib/emails/enquiry.ts`), and the enquirer gets an automatic acknowledgement (`lib/emails/autoReply.ts`). The acknowledgement's wording is edited in Sanity under Contact > Auto-reply email and can be switched off there. It never repeats the enquirer's message. Both need `RESEND_API_KEY` and a verified sending domain.

## Setup

### 1. Sanity

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage) with a `production` dataset.
2. In the project's **API > CORS origins**, add `http://localhost:3000`, `https://camden-therapist.vercel.app` and the live domain, each with credentials allowed. The Studio login and live updates both need this.
3. Under **API > Tokens**, create a **Viewer** token (`SANITY_API_READ_TOKEN`) and an **Editor** token (`SANITY_API_WRITE_TOKEN`). Add both to Vercel as Sensitive variables.
4. Put the project ID in `.env.local` (copy `.env.example`).
5. Load the launch content and images:
   ```bash
   npx sanity login
   npm run seed
   ```
   Only run the seed once. It overwrites the CMS content with the launch content.
6. Invite Cordy to the project as an **Editor**. She edits at `https://www.camdentherapist.co.uk/studio`.

### 2. Resend

1. Add and verify `camdentherapist.co.uk` in Resend (DNS records at GoDaddy).
2. Create an API key with sending access.
3. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (for example `Camden Therapist <website@camdentherapist.co.uk>`).
4. Enquiries go to the email in Sanity Site settings unless `CONTACT_TO_EMAIL` is set. Reply-to is the enquirer, so Cordy can reply directly.

Without `RESEND_API_KEY`, the form shows a message asking people to email or call instead.

### 3. Vercel

1. Import the GitHub repo into Vercel (framework preset: Next.js).
2. Add every variable from `.env.example` under Settings > Environment Variables.
3. Add the domain `www.camdentherapist.co.uk` (and redirect the bare domain to it), then update DNS at GoDaddy.

### 4. Rebuild on publish (required)

In Sanity, go to **API > Webhooks** and add a webhook:
- URL: `https://www.camdentherapist.co.uk/api/revalidate`
- Trigger on: create, update, delete
- Secret: the same value as `SANITY_REVALIDATE_SECRET`

## SEO built in

- A page title, description and canonical URL for each page, editable in Sanity
- `sitemap.xml` and `robots.txt`. Vercel preview URLs are set to noindex.
- Structured data: `ProfessionalService` on the home page and `FAQPage` on Fees & locations
- Optimised images (AVIF/WebP, correct sizes), self-hosted fonts, and alt text on every image
- `/privacy-policy` redirects to `/privacy-notice`. The old site was a single page, so no other redirects are needed.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint     # type check
```
