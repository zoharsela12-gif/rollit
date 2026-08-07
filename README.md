# Rollit — Landing Page

Lead-collection landing page for Rollit, a patented accessory that makes personal kick scooters easy to carry and store. Built for the product's upcoming appearance on Shark Tank Israel ("הכרישים").

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Hebrew (RTL, default) / English (LTR) toggle — see `lib/content.ts` and `lib/LanguageContext.tsx`
- Lead form posts to `app/api/leads/route.ts`, currently persisted to a local `data/leads.json` file via `lib/leads.ts`. That module is written so swapping in Supabase later only touches `saveLead()` — callers don't change.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Brand assets

Source logo files (`green logo.jpg`, `white logo.jpg`) and the product one-pagers (`Rollit.pdf`, `מידע על רוליט.pdf`) live at the repo root as reference material. Processed, transparent-background versions used on the site live in `public/brand/`.
