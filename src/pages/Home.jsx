import { Link } from 'react-router-dom'
import { business, areas } from '../data/business.js'
import { generalFaqs } from '../data/content.js'
import { services } from '../data/services.js'
import ThermalSlider from '../components/ThermalSlider.jsx'
import AtticScroll from '../components/AtticScroll.jsx'
import CellCompare from '../components/CellCompare.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { ServiceGrid, TrustRow, Benefits } from '../components/sections.jsx'
import { Icon, Reveal, CallButton, Faq } from '../components/ui.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__bubbles" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="hero__kicker"><Icon name="pin" /> Alexandria · Central Louisiana · {business.experience} years experience</p>
            <h1>Spray foam that <span className="hero__seal">seals it tight.</span></h1>
            <p className="hero__lead">
              Stop paying to cool your attic. Seal Tite insulates homes, barndominiums, metal buildings and businesses
              across Central Louisiana with open and closed-cell spray foam.
            </p>
            <div className="hero__btns">
              <Link to="/contact" className="btn btn--gold btn--lg">Free estimate <Icon name="arrow" /></Link>
              <CallButton className="btn btn--outline-light btn--lg" label={business.phone} />
            </div>
            <ul className="hero__ticks">
              <li><Icon name="check" /> Free estimates</li>
              <li><Icon name="check" /> Residential &amp; commercial</li>
              <li><Icon name="check" /> After-hours emergencies</li>
            </ul>
          </div>
          <div className="hero__visual"><ThermalSlider /></div>
        </div>
      </section>

      <div className="container trust-wrap"><TrustRow /></div>

      <AtticScroll />

      <section className="section" aria-labelledby="svc-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">What we insulate</p>
            <h2 id="svc-title" className="section__title">From the attic to the steel building</h2>
            <p className="section__lead">Homes, shops, barndos, warehouses, containers and campers. If it has walls and a roof, we can seal it.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="benefits-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Why spray foam</p>
            <h2 id="benefits-title" className="section__title section__title--light">More than insulation</h2>
            <p className="section__lead section__lead--light">Batts and blown insulation slow heat down. Spray foam also stops the air, the humidity and the noise.</p>
          </div>
          <Benefits />
        </div>
      </section>

      <section className="section" aria-labelledby="cells-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Open cell or closed cell?</p>
            <h2 id="cells-title" className="section__title">Two foams. Different jobs.</h2>
            <p className="section__lead">Tap between them to see the difference under the microscope. We'll recommend the right one, or a mix, for your building.</p>
          </div>
          <CellCompare compact />
          <div className="center-row"><Link to="/open-vs-closed-cell" className="btn btn--ghost">Full open vs. closed cell guide <Icon name="arrow" /></Link></div>
        </div>
      </section>

      <section className="section section--steel split" aria-labelledby="steel-title">
        <div className="container split__inner">
          <Reveal className="split__media">
            <SteelBuildingArt />
          </Reveal>
          <Reveal className="split__copy" delay={100}>
            <p className="eyebrow">One contractor</p>
            <h2 id="steel-title" className="section__title">We build it. Then we seal it.</h2>
            <p>You don't need to hunt down a separate steel building contractor and an insulation contractor. Seal Tite builds steel buildings and greenhouses and insulates them, so your project stays on one schedule with one phone number.</p>
            <ul className="checks">
              <li><Icon name="check" /> Steel building and greenhouse construction</li>
              <li><Icon name="check" /> Closed-cell foam to stop condensation on metal</li>
              <li><Icon name="check" /> Floating boathouse repair</li>
            </ul>
            <Link to="/services/steel-buildings-and-greenhouses" className="btn btn--dark">Steel buildings &amp; greenhouses</Link>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="areas-title">
        <div className="container areas-teaser">
          <div>
            <p className="eyebrow">Where we work</p>
            <h2 id="areas-title" className="section__title">Serving Central Louisiana</h2>
            <p className="section__lead">Based on North 3rd Street in Alexandria and working throughout Cenla.</p>
            <Link to="/service-areas" className="btn btn--ghost">See service areas</Link>
          </div>
          <ul className="area-chips">
            {areas.map(a => <li key={a.name}><Icon name="pin" /> {a.name}<small>{a.parish}</small></li>)}
          </ul>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container narrow"><Faq items={generalFaqs.slice(0, 5)} title="Common questions" /></div>
      </section>

      <section className="section contact-split" aria-labelledby="home-contact">
        <div className="container contact-split__inner">
          <div>
            <p className="eyebrow">Free estimate</p>
            <h2 id="home-contact" className="section__title">Let's seal it tight.</h2>
            <p className="section__lead">Tell us about your project. We'll come out, measure and give you a clear price in writing.</p>
            <ul className="contact-lines">
              <li><a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a></li>
              <li><Icon name="clock" /> {business.hoursText}</li>
              <li><Icon name="bolt" /> {business.hoursNote}</li>
              <li><a href={business.mapsUrl} target="_blank" rel="noopener"><Icon name="pin" /> {business.street}, {business.city}</a></li>
            </ul>
            <p className="muted small">Popular: {services.slice(0, 4).map((s, i) => <span key={s.slug}>{i > 0 && ' · '}<Link to={`/services/${s.slug}`}>{s.name}</Link></span>)}</p>
          </div>
          <div className="card"><ContactForm source="Home page" /></div>
        </div>
      </section>
    </>
  )
}

function SteelBuildingArt() {
  return (
    <svg viewBox="0 0 560 380" className="steel-art" role="img" aria-label="Illustration of a steel building with spray foam being applied to its interior walls">
      <defs>
        <linearGradient id="sa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2230" /><stop offset="1" stopColor="#262d3d" /></linearGradient>
        <pattern id="sa-rib" width="18" height="10" patternUnits="userSpaceOnUse"><rect width="18" height="10" fill="#8f99a8" /><rect width="4" height="10" fill="#b6bfcc" /></pattern>
      </defs>
      <rect width="560" height="380" rx="16" fill="url(#sa-sky)" />
      <rect y="320" width="560" height="60" fill="#151821" />
      <polygon points="70,150 280,70 490,150" fill="#a8b2c0" />
      <rect x="70" y="150" width="420" height="170" fill="url(#sa-rib)" />
      {/* cutaway interior */}
      <rect x="250" y="170" width="220" height="150" fill="#2a2f3a" />
      <rect x="250" y="170" width="220" height="150" fill="none" stroke="#5b6472" strokeWidth="2" />
      <g className="steel-foam">
        <path d="M262 318 V182 h22 V318 z" />
        <path d="M296 318 V182 h22 V318 z" />
        <path d="M330 318 V182 h22 V318 z" />
      </g>
      <rect x="110" y="230" width="100" height="90" fill="#646d7b" stroke="#4a525e" strokeWidth="3" />
      <path d="M110 245h100M110 260h100M110 275h100M110 290h100M110 305h100" stroke="#545c69" strokeWidth="2" />
      {/* installer silhouette spraying */}
      <g transform="translate(410 232)">
        <circle cx="0" cy="0" r="11" fill="#e3a72f" />
        <path d="M-14 12 h28 l6 50 h-40 z" fill="#d8dde6" />
        <path d="M-8 62 l-4 26 h9 l3 -26 M8 62 l4 26 h-9 l-3 -26" fill="#3a404c" />
        <path d="M-10 22 L-38 6" stroke="#d8dde6" strokeWidth="9" strokeLinecap="round" />
        <rect x="-52" y="-2" width="18" height="10" rx="2" fill="#e3a72f" transform="rotate(-28 -43 3)" />
        <path className="steel-spray" d="M-52 0 L-80 -26 L-84 18 Z" fill="#fff2c4" opacity=".55" />
      </g>
      <text x="280" y="360" textAnchor="middle" className="svg-label-dark">STEEL BUILDING + CLOSED-CELL FOAM</text>
    </svg>
  )
}
