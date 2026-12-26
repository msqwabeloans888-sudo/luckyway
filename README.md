# LUCKYWAY

FIND. QUALIFY. WIN. For construction and mining. Domain: luckyway.co.za

A static, responsive marketing site built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, shadcn/ui-style components on Radix, and Lucide icons.

## Run locally

Requires Node.js 22 (the version this was built with).

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks:

```bash
npm run lint
npm run typecheck
npm run build && npm start
```

## Environment variables

Both are optional. Copy `.env.example` to `.env.local`. They are read at build time.

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, Open Graph tags, sitemap and robots. Defaults to `https://luckyway.co.za`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public inbox. When set, the contact form offers "Open email draft" and the Support page shows the address. |

## Deploy to Vercel

1. Create a new GitHub repository and push this folder:
   ```bash
   git init
   git add -A && git commit -m "LUCKYWAY Phase 1"
   git remote add origin <your-repository-url>
   git push -u origin HEAD
   ```
2. In Vercel, choose **Add New > Project** and import the repository. The Next.js preset needs no changes.
3. Add the environment variables above, then deploy.
4. Under the project's domain settings, add `luckyway.co.za` and `www.luckyway.co.za`, then create the DNS records Vercel shows at your domain registrar.

## Supabase setup

1. Create a project at supabase.com (or use your existing one).
2. In **SQL Editor**, run `supabase/migrations/20261226000000_phase3.sql` once. It expects that these tables do not already exist.
3. In **Authentication > URL Configuration**, set Site URL to your live address and add `https://YOUR-DOMAIN/auth/confirm**` to Redirect URLs (add each domain you use).
4. In **Authentication > Providers > Email**, keep "Confirm email" on and set the minimum password length to 10.
5. In Vercel **Settings > Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (the `sb_publishable_...` key, never a secret key), then redeploy.
6. Before real customers: add custom SMTP in **Authentication > Emails**. The built-in sender is heavily limited and meant for testing.
7. Recommended, so links work when opened on another device. In the email templates use:
   - Confirm signup: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup`
   - Reset password: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`

Security tests: `supabase/tests/` (run `local-stubs.sql`, the migration, then `rls.test.sql` on an empty local PostgreSQL only).

## Structure

```
app/          routes, metadata, sitemap, robots, error, loading and 404 states
components/   ui (primitives), layout, sections, forms, demos
lib/          site settings, page content, demonstration data
types/        shared TypeScript types
public/       artwork and social sharing image
              (machinery scene taken from the LUCKYWAY homepage mockup and upscaled)
```

## Where to edit

- Navigation, site name, description: `lib/site.ts`
- Features, industries, FAQs, prices, demo partners: `lib/content.ts`
- Demo opportunities: `lib/opportunities.ts`
- Colours and type: `app/globals.css`
- Images: replace the files in `public/images/` with licensed photographs using the same names, and update the `alt` text.

## What is deliberately not built

No payments, AI, email sending or live tender data.

- No team invitation screen or document upload screen yet (database functions and storage rules are ready).
- The contact form prepares a message to copy or open in an email app. It does not send it.
- Bid check, passport, proposal and partner screens use fictional data held in the code.

## Before going live

- Replace the machinery artwork with the original high-resolution file, and confirm you hold the rights to use it.
- Confirm prices and VAT treatment.
- Add real contact details (`app/support/page.tsx` and the variable above).
- Add a privacy notice and terms. If you start collecting personal information, review your POPIA obligations first.
- The logo icon is `public/images/logo-icon.png` (favicon: `app/icon.png`). Regenerate `public/og.jpg` to match.
- Replace testimonial placeholders only with approved, real quotes.
