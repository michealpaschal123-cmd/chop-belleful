# Chop Belleful Kitchen

Mobile-first food ordering app for Chop Belleful Kitchen, Owerri, Nigeria.

## Setup

Install dependencies with `npm install`, then run `npm run dev`.

The Supabase browser client is configured in `src/lib/supabase.js` using the project's public anon key. Never add a Supabase service-role key to frontend code.

## Build and deployment

Build with `npm run build`. The production build is written to `dist`.

Cloudflare Pages is connected to the `main` branch of this repository and uses:
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Pushes to `main` trigger production deployments automatically. No path include or exclude filters are configured, so changes throughout the repository can trigger a build.
