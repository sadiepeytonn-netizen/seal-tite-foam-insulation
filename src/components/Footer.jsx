import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { Logo, Icon } from './ui.jsx'

export function MobileCallBar() {
  return (
    <div className="callbar" role="navigation" aria-label="Quick contact">
      <a href={business.phoneHref}><Icon name="phone" /> Call</a>
      <a href={business.smsHref}><Icon name="sms" /> Text</a>
      <Link to="/contact" className="is-gold">Free Estimate</Link>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="heat-line" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Spray foam insulation, steel buildings and greenhouses for homes, farms and businesses across {business.region}. {business.experience} years of insulation experience.</p>
          <p className="footer__tag">{business.tagline}</p>
        </div>
        <div>
          <h3>Services</h3>
          <ul>{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/open-vs-closed-cell">Open vs. Closed Cell Foam</Link></li>
            <li><Link to="/service-areas">Service Areas</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Free Estimate</Link></li>
          </ul>
          <h3 className="mt">Areas</h3>
          <ul>{areas.map(a => <li key={a.name}>{a.name}, LA</li>)}</ul>
        </div>
        <div>
          <h3>Contact</h3>
          <address>
            <a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a>
            <a href={`mailto:${business.email}`}><Icon name="mail" /> {business.email}</a>
            <a href={business.mapsUrl} target="_blank" rel="noopener"><Icon name="pin" /> {business.street}<br />{business.city}, {business.state} {business.zip}</a>
            <span><Icon name="clock" /> {business.hoursText}</span>
            <span><Icon name="bolt" /> {business.hoursNote}</span>
          </address>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
        <span>Alexandria, Louisiana</span>
      </div>
    </footer>
  )
}
