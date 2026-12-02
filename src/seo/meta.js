import { SITE_URL, business, areas } from '../data/business.js'
import { services, serviceBySlug } from '../data/services.js'
import { generalFaqs, foamTypes } from '../data/content.js'

const BIZ_ID = `${SITE_URL}/#business`
const SITE_ID = `${SITE_URL}/#website`
const OG_IMAGE = `${SITE_URL}/images/og-seal-tite.jpg`
const BRAND = ' | Seal Tite Foam Insulation'

export const staticRoutes = [
  '/', '/services', '/open-vs-closed-cell', '/about', '/service-areas', '/faq', '/contact',
  ...services.map(s => `/services/${s.slug}`),
]

const areaServed = () => areas.map(a => ({ '@type': 'City', name: `${a.name}, Louisiana` }))

const localBusiness = () => ({
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': BIZ_ID,
  name: business.name,
  url: SITE_URL + '/',
  logo: `${SITE_URL}/logo.png`,
  image: [OG_IMAGE],
  description: 'Spray foam insulation contractor in Alexandria, Louisiana: open and closed-cell spray foam for homes, commercial buildings, metal buildings, barndominiums, crawl spaces, mobile homes, RVs and shipping containers, plus steel building and greenhouse construction and floating boathouse repair.',
  slogan: business.tagline,
  telephone: '+1-318-451-8483',
  email: business.email,
  priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: business.street, addressLocality: business.city, addressRegion: business.state, postalCode: business.zip, addressCountry: 'US' },
  areaServed: areaServed(),
  openingHoursSpecification: business.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  hasMap: business.mapsUrl,
  knowsAbout: ['Spray polyurethane foam', 'Open-cell spray foam', 'Closed-cell spray foam', 'Air sealing', 'Metal building condensation', 'Attic encapsulation', 'Steel building construction'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Insulation and building services',
    itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}` } })),
  },
})

const website = () => ({ '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL + '/', name: business.name, publisher: { '@id': BIZ_ID }, inLanguage: 'en-US' })
const breadcrumbs = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })) })
const faqPage = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
const webPage = (path, title, description, type = 'WebPage') => ({
  '@type': type, '@id': `${SITE_URL}${path}#webpage`, url: SITE_URL + path, name: title, description,
  isPartOf: { '@id': SITE_ID }, about: { '@id': BIZ_ID }, inLanguage: 'en-US',
})
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

export function getMeta(path) {
  const p = path.replace(/\/+$/, '') || '/'
  let title, description, schema
  const robots = 'index,follow,max-image-preview:large,max-snippet:-1'

  if (p.startsWith('/services/')) {
    const s = serviceBySlug[p.split('/')[2]]
    if (!s) return notFound()
    title = s.metaTitle + BRAND
    description = s.metaDescription
    schema = graph(
      webPage(p, title, description),
      { '@type': 'Service', '@id': `${SITE_URL}${p}#service`, name: s.name, serviceType: s.name, description: s.lead, provider: { '@id': BIZ_ID }, url: SITE_URL + p, areaServed: areaServed() },
      faqPage(s.faqs),
      breadcrumbs([['Home', '/'], ['Services', '/services'], [s.name, p]]),
    )
    return { title, description, canonical: SITE_URL + p, schema, robots }
  }

  switch (p) {
    case '/':
      title = 'Spray Foam Insulation in Alexandria, LA | Seal Tite Foam Insulation'
      description = 'Open and closed-cell spray foam insulation for homes, metal buildings, barndominiums and businesses in Alexandria and Central Louisiana. Free estimates. Call (318) 451-8483.'
      schema = graph(localBusiness(), website(), webPage(p, title, description), faqPage(generalFaqs.slice(0, 5)))
      break
    case '/services':
      title = 'Spray Foam & Building Services' + BRAND
      description = 'Every service Seal Tite offers in Central Louisiana: residential and commercial spray foam, metal buildings, barndominiums, crawl spaces, containers, steel buildings and more.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), { '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE_URL}/services/${s.slug}` })) }, breadcrumbs([['Home', '/'], ['Services', p]]))
      break
    case '/open-vs-closed-cell':
      title = 'Open Cell vs. Closed Cell Spray Foam: Which Do You Need?' + BRAND
      description = `Open-cell vs. closed-cell spray foam compared: R-value (${foamTypes.open.stats[0][1]} vs ${foamTypes.closed.stats[0][1]} per inch), moisture, cost and where each belongs.`
      schema = graph(webPage(p, title, description), { '@type': 'Article', headline: 'Open cell vs. closed cell spray foam', author: { '@id': BIZ_ID }, publisher: { '@id': BIZ_ID }, image: OG_IMAGE, mainEntityOfPage: `${SITE_URL}${p}#webpage` }, breadcrumbs([['Home', '/'], ['Open vs Closed Cell', p]]))
      break
    case '/about':
      title = 'About Us' + BRAND
      description = `Seal Tite Foam Insulation brings ${business.experience} years of insulation experience to Central Louisiana, plus steel building and greenhouse construction.`
      schema = graph(webPage(p, title, description, 'AboutPage'), breadcrumbs([['Home', '/'], ['About', p]]))
      break
    case '/service-areas':
      title = 'Service Areas in Central Louisiana' + BRAND
      description = 'Spray foam insulation in Alexandria, Pineville, Leesville, Marksville, Natchitoches and the surrounding Central Louisiana area.'
      schema = graph(webPage(p, title, description), breadcrumbs([['Home', '/'], ['Service Areas', p]]))
      break
    case '/faq':
      title = 'Spray Foam FAQ' + BRAND
      description = 'Answers to common spray foam questions: open vs. closed cell, cost, safety, metal building condensation, crawl spaces and more.'
      schema = graph(webPage(p, title, description), faqPage([...generalFaqs, ...services.flatMap(s => s.faqs.slice(0, 1))]), breadcrumbs([['Home', '/'], ['FAQ', p]]))
      break
    case '/contact':
      title = 'Free Estimate & Contact' + BRAND
      description = `Request a free spray foam insulation estimate in Central Louisiana. Call ${business.phone}, ${business.hoursText}, or send the form.`
      schema = graph(webPage(p, title, description, 'ContactPage'), breadcrumbs([['Home', '/'], ['Contact', p]]))
      break
    default:
      return notFound()
  }
  return { title, description, canonical: SITE_URL + (p === '/' ? '/' : p), schema, robots }
}

function notFound() {
  return { title: 'Page Not Found' + BRAND, description: 'This page could not be found.', canonical: null, schema: null, robots: 'noindex,follow' }
}

export function headTags(path) {
  const m = getMeta(path)
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${business.name}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical && `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    m.schema && `<script type="application/ld+json">${JSON.stringify(m.schema).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
