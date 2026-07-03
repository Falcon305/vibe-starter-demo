# vibe-starter demo

A live SaaS scaffolded from [vibe-starter](https://github.com/Falcon305/vibe-starter) with four
modules installed and nothing else changed:

- **`auth-better-auth`** — email/password auth you own, in your own Postgres.
- **`dashboard`** — a protected `/dashboard` behind the session.
- **`payments-stripe`** — Stripe Checkout in test mode with a webhook-backed subscription.
- **`contact-form`** — a rate-limited, validated contact form that emails through Resend.

Every security and legal default from the base is still in place: nonce-based CSP, hardened
headers, a GDPR-complete cookie banner, and generated privacy/terms/cookies pages.

## Run it locally

```bash
pnpm install
cp .env.example .env.local   # fill in the values below
pnpm db:generate && pnpm db:migrate
pnpm dev
```

## Environment

| Variable | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your deployment URL (e.g. `http://localhost:3000` locally). |
| `DATABASE_URL` | A Postgres connection string ([Neon](https://neon.tech) free tier works). |
| `BETTER_AUTH_SECRET` | Any long random string (`openssl rand -base64 32`). |
| `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_EMAIL` | A [Resend](https://resend.com) API key and your addresses. |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID` | Stripe **test-mode** keys and a recurring price. |

## Deploy

This is a standard Next.js app — import the repo into Vercel, add the environment variables above,
and deploy. Use a hosted Postgres (Neon) and Stripe test-mode keys.

Built with [vibe-starter](https://github.com/Falcon305/vibe-starter). Describe your business in
plain English and it scaffolds an app like this one for you.
