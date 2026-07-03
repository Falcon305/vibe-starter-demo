import type { CookieEntry, Subprocessor } from "@/lib/legal/config";

export const moduleSubprocessors: Subprocessor[] = [
  {
    "name": "Neon",
    "purpose": "Managed Postgres database hosting",
    "url": "https://neon.tech/privacy-policy"
  },
  {
    "name": "Resend",
    "purpose": "Transactional email delivery",
    "url": "https://resend.com/legal/privacy-policy"
  },
  {
    "name": "Stripe",
    "purpose": "Payment processing",
    "url": "https://stripe.com/privacy"
  }
];

export const moduleCookies: CookieEntry[] = [
  {
    "name": "better-auth.session_token",
    "category": "necessary",
    "purpose": "Keeps you signed in",
    "provider": "This site",
    "retention": "Session"
  }
];

export const moduleDataCollected: string[] = [
  "Account email and a securely hashed password",
  "Email addresses and message content for delivery",
  "Billing details processed by Stripe",
  "Contact form name, email, and message"
];
