// Turns the React app into static HTML for every route so search engines and
// AI crawlers see full content, titles and schema. Also writes sitemap.xml,
// robots.txt and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, headTags, staticRoutes, SITE_URL, business, areas, services, generalFaqs, atticStages } = ssr
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

for (const route of [...staticRoutes, '/404']) {
  const html = template.replace('<!--app-head-->', headTags(route)).replace('<!--app-html-->', render(route))
  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log('prerendered', route)
}

const prio = r => (r === '/' ? '1.0' : r.startsWith('/services') ? '0.9' : '0.7')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes.map(r => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod><priority>${prio(r)}</priority></url>`).join('\n')}
</urlset>
`)

const bots = ['Googlebot', 'Bingbot', 'Google-Extended', 'Applebot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Amazonbot', 'DuckAssistBot']
fs.writeFileSync(path.join(dist, 'robots.txt'), `# ${business.name}: search engines and AI assistants welcome.
${bots.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`)

const llms = `# ${business.name}

> Spray foam insulation contractor based at ${business.street}, ${business.city}, ${business.state} ${business.zip}, serving ${business.region}. Open-cell and closed-cell spray foam for homes, commercial buildings, metal buildings and warehouses, barndominiums and pole barns, crawl spaces, mobile homes, RVs and shipping containers. Also builds steel buildings and greenhouses and repairs floating boathouses. ${business.experience} years of insulation experience. Free estimates.

- Phone: ${business.phone}
- Email: ${business.email}
- Hours: ${business.hoursText} (${business.hoursNote})
- Service area: ${areas.map(a => a.name).join(', ')} and Central Louisiana

## Services
${services.map(s => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.short}`).join('\n')}

## How spray foam works in an attic
${atticStages.map(s => `${s.n}. ${s.title}: ${s.text}`).join('\n')}

## FAQ
${generalFaqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n')}
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`done: ${staticRoutes.length} pages + 404`)
