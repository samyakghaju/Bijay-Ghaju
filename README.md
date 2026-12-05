# Sajilo Sewa clone

A local copy of the sajilosewa.com home page (captured 2026-12-05), rebuilt in Next.js 16 + Tailwind v4.
For learning and reference only: it uses Sajilo Sewa's name, branding and content, so don't publish or deploy it.

## Run it
```
npm install
npm run dev        # http://localhost:3000
```
`npm run check` runs lint, typecheck and a production build.

## What's where
- `src/app/page.tsx`: the page (header, hero, banners, categories, services, AMC plans, project, testimonials, app promo, steps, footer)
- `src/components/sites/sajilosewa/`: components. `data.ts` holds the content; `header.tsx`, `hero.tsx`, `carousels.tsx`, `promo-modal.tsx` are the interactive parts
- `public/sites/sajilosewa/`: all images (re-download with `node scripts/download-sajilosewa-assets.mjs`)
- `docs/research/sajilosewa/`: behaviour notes, page map, captured HTML, and converted JSX per section
- `docs/design-references/sajilosewa/`: screenshots of the original, and side-by-side QA shots

## Not wired up
Search, "Send OTP" and "Get Free Quote" have no backend. Links keep the original site's paths, so most lead to a 404 here.
"# Bijay-Ghaju" 
