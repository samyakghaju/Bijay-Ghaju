# Bijay Electronics website

The website for **Bijay Electronics**: electronics and electrical repair across Kathmandu, Lalitpur and Bhaktapur,
from the office in Madhyapur Thimi. Live at https://bijayghaju.com.np.

Next.js 16. English at `/`, Nepali at `/ne`. Repair pages: `/tv-repair`, `/fridge-repair`, `/washing-machine-repair`
(and the same under `/ne`).

## Run it
```
npm install
npm run dev        # http://localhost:3000
```
`npm run check` runs lint, typecheck and a production build.

## Where things are
- `src/components/sites/bijay/content.ts`: every word on the page in English and Nepali, the 14 repairs, and the
  contact details (phone, WhatsApp, areas, office, hours). Edit text here.
- `src/components/sites/bijay/`: the page sections (`header.tsx`, `hero.tsx` with the booking form, `sections.tsx`)
  and `seo.ts` (titles, descriptions, structured data, the site address).
- `src/components/sites/bijay/services.ts`: the text of the repair pages. A new page also needs a line in `repairPages`
  (`content.ts`) and two small route files like `src/app/(en)/fridge-repair/page.tsx`.
- `src/app/api/book/route.ts`: the booking form's email sender.
- `src/app/robots.ts`, `sitemap.ts`, `manifest.ts`, `llms.txt/route.ts`: files for search engines and AI assistants.
- `public/sites/bijay/`: logos, icons, share image, hero picture.

## Repair photos
Put a square picture (800px wide) in `public/sites/bijay/repairs/` and add
`photo: "/sites/bijay/repairs/<file>"` to that repair in `content.ts`.

## Booking emails
Bookings are emailed through Gmail. Set these as environment variables (in Vercel: Settings, Environment Variables;
locally: `.env.local`, which git ignores):
- `GMAIL_USER`: the Gmail address that sends the emails
- `GMAIL_APP_PASSWORD`: a Google app password (https://myaccount.google.com/apppasswords), not the normal password
- `BOOKING_TO`: the inbox that receives bookings (empty = `GMAIL_USER`)

Without them the form still works and offers Call and WhatsApp instead.
