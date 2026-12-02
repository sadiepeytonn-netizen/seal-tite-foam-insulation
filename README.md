# Seal Tite Foam Insulation: website mockup

React + Vite site, prerendered to static HTML for every route. Deploys on Vercel the same way as Vigilant Septic.

```
npm install
npm run dev     # local dev
npm run build   # build + prerender to dist/
```

## Highlights
- **Thermal hero:** a draggable "thermal camera" before/after of a house, with and without spray foam.
- **Attic scroll animation:** as you scroll, heat pours through the roof, a spray rig lays foam along the deck, the foam expands, then the attic and house cool down (with live attic temperature and AC readouts).
- **Open vs. closed cell microscope:** a toggle showing the cell structure of each foam type, with stats and an R-19 thickness comparison.
- 12 service pages, an open vs. closed cell guide, service areas, FAQ, contact, a leave-site popup and a mobile call bar.
- SEO: per-page titles and descriptions, LocalBusiness / Service / FAQ / Breadcrumb JSON-LD, sitemap, robots.txt and llms.txt.

## Before launch (mockup placeholders)
- `src/data/business.js`
  - `SITE_URL` points at the Vercel preview. Change it to `https://sealtitefoaminsulation.com` when the domain moves.
  - `formEmail` is `null`, so forms run in demo mode and send nothing. Set it to the owner's inbox to receive leads via FormSubmit.
  - Confirm the email, hours, "30+ years" claim and the five service-area towns (all taken from the current site and Google profile).
- No reviews or testimonials are shown. Add real ones once the owner provides them.
- Thermal and attic temperatures are labeled as illustrations.
