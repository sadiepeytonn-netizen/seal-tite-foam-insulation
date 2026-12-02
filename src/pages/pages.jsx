import { Link, useParams } from 'react-router-dom'
import { services, serviceBySlug, process } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { generalFaqs, foamTypes } from '../data/content.js'
import ContactForm from '../components/ContactForm.jsx'
import CellCompare from '../components/CellCompare.jsx'
import { CtaBand, ServiceGrid, Benefits } from '../components/sections.jsx'
import { Icon, Reveal, Breadcrumbs, Faq, CallButton } from '../components/ui.jsx'

export function PageHero({ crumbs, eyebrow, title, lead, icon, children }) {
  return (
    <section className="page-hero">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="page-hero__row">
          {icon && <span className="page-hero__icon"><Icon name={icon} /></span>}
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {lead && <p className="page-hero__lead">{lead}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Services', '/services']]} eyebrow="What we do" title="Spray foam & building services"
        lead="Open and closed-cell spray foam for homes, businesses and metal buildings, plus steel building construction and boathouse repair, across Central Louisiana." />
      <section className="section">
        <div className="container svc-list">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 80}>
              <article className="svc-row">
                <span className="svc-row__icon"><Icon name={s.icon} /></span>
                <div>
                  <h2><Link to={`/services/${s.slug}`}>{s.name}</Link></h2>
                  <p>{s.lead}</p>
                  <ul className="svc-row__tags">{s.includes.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
                  <Link to={`/services/${s.slug}`} className="link-arrow">{s.name} details <Icon name="arrow" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ServiceDetail() {
  const { slug } = useParams()
  const s = serviceBySlug[slug]
  if (!s) return <NotFound />
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Services', '/services'], [s.name, `/services/${s.slug}`]]} icon={s.icon} title={s.name} lead={s.lead}>
        <div className="hero__btns">
          <a href="#request" className="btn btn--gold">Free estimate</a>
          <CallButton className="btn btn--outline-light" />
        </div>
      </PageHero>
      <section className="section">
        <div className="container detail">
          <article className="detail__main prose">
            {s.body.map((p, i) => <p key={i}>{p}</p>)}
            <div className="best-for"><Icon name="star" /><p><strong>Best for:</strong> {s.bestFor}</p></div>

            <h2>What we cover</h2>
            <ul className="checks checks--grid">{s.includes.map(i => <li key={i}><Icon name="check" /> {i}</li>)}</ul>

            <h2>How a job goes</h2>
            <ol className="process">
              {process.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 70}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>
              ))}
            </ol>

            <Faq items={s.faqs} title={`${s.name} FAQ`} />

            <h2>Related services</h2>
            <div className="related">
              {s.related.map(r => serviceBySlug[r]).filter(Boolean).map(r => (
                <Link key={r.slug} to={`/services/${r.slug}`} className="related__item">
                  <Icon name={r.icon} /><span><strong>{r.name}</strong><small>{r.short}</small></span><Icon name="arrow" />
                </Link>
              ))}
            </div>
            <p className="muted">Not sure which foam you need? Read our <Link to="/open-vs-closed-cell">open vs. closed cell guide</Link>.</p>
          </article>
          <aside className="detail__aside" id="request">
            <div className="card sticky">
              <h2 className="card__title">Free estimate</h2>
              <ContactForm source={`${s.name} page`} defaultService={s.name} />
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function FoamGuide() {
  const rows = Object.keys(foamTypes.open.stats).map(i => [foamTypes.open.stats[i][0], foamTypes.open.stats[i][1], foamTypes.closed.stats[i][1]])
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Open vs Closed Cell', '/open-vs-closed-cell']]} eyebrow="Homeowner guide" title="Open cell vs. closed cell spray foam"
        lead="Both seal air leaks. They are built differently, cost differently and belong in different places. Here's how to tell which one your building needs." />
      <section className="section">
        <div className="container"><CellCompare /></div>
      </section>
      <section className="section section--sand">
        <div className="container narrow prose">
          <h2>Side by side</h2>
          <div className="table-wrap">
            <table className="compare">
              <thead><tr><th scope="col"></th><th scope="col">Open cell</th><th scope="col">Closed cell</th></tr></thead>
              <tbody>{rows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted small">Typical published values for each foam type. Exact numbers depend on the product.</p>
          <h2>When we use open cell</h2>
          <p>Open-cell foam is our usual pick for home attics (sprayed on the underside of the roof deck) and for interior walls where sound control matters. It expands a lot, fills irregular gaps and costs less per inch.</p>
          <h2>When we use closed cell</h2>
          <p>Closed-cell foam goes where moisture is a concern or space is tight: metal buildings, barndominiums, crawl spaces, rim joists, shipping containers, RVs and boathouses. It bonds to steel and stops condensation, and its rigidity adds strength.</p>
          <h2>Using both</h2>
          <p>Many projects use both, such as closed-cell against metal walls and open-cell in the roof or interior walls. We'll lay out the options and the price for each.</p>
        </div>
      </section>
      <section className="section">
        <div className="container"><div className="section__head"><h2 className="section__title">What either one gets you</h2></div><Benefits /></div>
      </section>
      <CtaBand title="Not sure which foam you need?" text="We'll look at your building and recommend the right one, or a mix, with the price in writing." />
    </>
  )
}

export function About() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['About', '/about']]} eyebrow="About us" title="Central Louisiana's foam & steel crew"
        lead={`Seal Tite Foam Insulation brings ${business.experience} years of insulation experience to homes, farms and businesses across Cenla.`} />
      <section className="section">
        <div className="container split__inner">
          <Reveal className="split__copy prose">
            <h2>Efficient, affordable and reliable</h2>
            <p>Seal Tite Foam Insulation is based in Alexandria and works throughout Central Louisiana. We install open and closed-cell spray foam in homes, commercial buildings, metal buildings, barndominiums, crawl spaces, mobile homes, RVs and shipping containers.</p>
            <p>We are also builders. We construct steel buildings and greenhouses and repair floating boathouses, which means one contractor can take a project from frame to fully sealed.</p>
            <p>Every job starts with a free estimate and a clear recommendation. We'll tell you which foam belongs where, how thick it should be and what it costs before we start.</p>
          </Reveal>
          <Reveal className="about-stats" delay={100}>
            <div><strong>{business.experience}</strong><span>Years of insulation experience</span></div>
            <div><strong>{services.length}</strong><span>Services under one roof</span></div>
            <div><strong>2</strong><span>Foam types: open &amp; closed cell</span></div>
            <div><strong>$0</strong><span>Estimates, with a clear recommendation</span></div>
          </Reveal>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container values">
          {[
            ['clipboard', 'Clear estimates', 'You get the foam type, thickness and price in writing before any work starts.'],
            ['shield', 'Done right', 'Proper prep, proper thickness and full coverage. No thin spots.'],
            ['check', 'Clean job sites', 'We protect your space while we work and clean up when we\'re done.'],
            ['bolt', 'There when you need us', 'Monday–Friday 7–5, with after-hours service for emergencies.'],
          ].map(([i, t, d]) => <Reveal key={t} className="value"><Icon name={i} /><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ServiceAreas() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Service Areas', '/service-areas']]} eyebrow="Where we work" title="Spray foam insulation across Central Louisiana"
        lead="From our shop in Alexandria we cover Rapides Parish and the surrounding communities of Cenla." />
      <section className="section">
        <div className="container">
          <div className="area-grid">
            {areas.map((a, i) => (
              <Reveal key={a.name} className="area-card" delay={(i % 3) * 60}>
                <h2><Icon name="pin" /> {a.name}, LA</h2>
                <small>{a.parish}</small>
                <p>{a.note}</p>
              </Reveal>
            ))}
          </div>
          <div className="map mt-lg">
            <iframe title="Seal Tite Foam Insulation on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=601%20N%203rd%20St%2C%20Alexandria%2C%20LA%2071301&z=9&output=embed" />
          </div>
          <div className="prose narrow mt-lg">
            <h2>Don't see your town?</h2>
            <p>If you're anywhere in Central Louisiana, call <a href={business.phoneHref}>{business.phone}</a> and ask. There's a good chance we can help.</p>
            <h2>Services in every area</h2>
            <ul className="inline-links">{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function FaqPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['FAQ', '/faq']]} eyebrow="Answers" title="Spray foam questions, answered"
        lead="Straight answers to what Central Louisiana homeowners and building owners ask us most." />
      <section className="section">
        <div className="container narrow">
          <Faq items={generalFaqs} title="General" id="faq-general" />
          {services.map(s => (
            <div key={s.slug}>
              <Faq items={s.faqs} title={s.name} id={`faq-${s.slug}`} />
              <p className="muted"><Link to={`/services/${s.slug}`}>More about {s.name.toLowerCase()} →</Link></p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call us. We're happy to explain." />
    </>
  )
}

export function Contact() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Contact', '/contact']]} eyebrow="Free estimate" title="Get a free spray foam estimate"
        lead="Tell us about your project and we'll call to set up a time to come out and measure." />
      <section className="section">
        <div className="container contact-split__inner">
          <div className="card"><ContactForm source="Contact page" /></div>
          <div className="contact-info">
            <a href={business.phoneHref} className="contact-tile"><Icon name="phone" /><span><strong>Call</strong>{business.phone}</span></a>
            <a href={`mailto:${business.email}`} className="contact-tile"><Icon name="mail" /><span><strong>Email</strong>{business.email}</span></a>
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="contact-tile"><Icon name="pin" /><span><strong>Shop</strong>{business.street}, {business.city}, {business.state} {business.zip}</span></a>
            <div className="contact-tile"><Icon name="clock" /><span><strong>Hours</strong>{business.hoursText} · {business.hoursNote}</span></div>
            <div className="map">
              <iframe title="Seal Tite Foam Insulation location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=601%20N%203rd%20St%2C%20Alexandria%2C%20LA%2071301&z=14&output=embed" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <PageHero title="Page not found" lead="That page doesn't exist, but we can still help seal up your building.">
        <div className="hero__btns"><Link to="/" className="btn btn--gold">Go home</Link></div>
      </PageHero>
      <section className="section"><div className="container"><ServiceGrid /></div></section>
    </>
  )
}
