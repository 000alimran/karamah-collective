# Karamah Collective website

New website for Karamah Collective ry (Helsinki), built with Next.js on the Karamah Brand Guidelines v1.0.

- `lib/content.js` — all copy in one place (ready for Finnish/Arabic later)
- `app/` — pages (home, about, four program pages, get involved, contact, privacy)
- `components/` — need chooser, scroll journey, Kaaf pattern field, calm mode, Manarah filter illustration
- `public/brand/` — logos recoloured from the supplied brand files

Environment variables:
- `NEXT_PUBLIC_SITE_LIVE=true` — allow search indexing and hide the preview ribbon (only on the real domain)
- `NEXT_PUBLIC_FORM_ENDPOINT` — form service URL; without it the contact form runs in preview mode and sends nothing

```
npm install
npm run dev
```
