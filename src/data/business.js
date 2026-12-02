// Single source of truth for business facts. Update here and every page, schema
// block, sitemap and llms.txt picks it up on the next build.
// Facts below come from the company's Google Business Profile and current website.
// MOCKUP: points at the Vercel preview. Switch to https://sealtitefoaminsulation.com at launch.
export const SITE_URL = 'https://seal-tite-foam-insulation.vercel.app'

export const business = {
  name: 'Seal Tite Foam Insulation',
  tagline: 'Seal it tight. Keep it right.',
  phone: '(318) 451-8483',
  phoneHref: 'tel:+13184518483',
  smsHref: 'sms:+13184518483',
  email: 'pacebuilders.jp@gmail.com',
  // MOCKUP: forms run in demo mode (no email is sent) while formEmail is null.
  // Set this to the owner's inbox to send leads through FormSubmit.
  formEmail: null,
  street: '601 N 3rd St',
  city: 'Alexandria',
  state: 'LA',
  zip: '71301',
  hoursText: 'Mon–Fri · 7 AM – 5 PM',
  hoursNote: 'After-hours emergency service available',
  hours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '17:00' }],
  region: 'Central Louisiana',
  experience: '30+',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Seal+Tite+Foam+Insulation+601+N+3rd+St+Alexandria+LA',
}

export const areas = [
  { name: 'Alexandria', parish: 'Rapides Parish', note: 'Home base. Homes, shops, warehouses and metal buildings across town.' },
  { name: 'Pineville', parish: 'Rapides Parish', note: 'Right across the Red River from our shop.' },
  { name: 'Leesville', parish: 'Vernon Parish', note: 'Residential retrofits, barndominiums and metal buildings.' },
  { name: 'Marksville', parish: 'Avoyelles Parish', note: 'Attics, crawl spaces, pole barns and ag buildings.' },
  { name: 'Natchitoches', parish: 'Natchitoches Parish', note: 'Historic homes, new builds and commercial space.' },
]
