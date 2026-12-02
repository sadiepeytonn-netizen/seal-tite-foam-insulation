import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Icon, Reveal, CallButton } from './ui.jsx'

export function ServiceGrid({ items = services, headingLevel = 'h3' }) {
  const H = headingLevel
  return (
    <div className="svc-grid">
      {items.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 70}>
          <Link to={`/services/${s.slug}`} className="svc-card">
            <span className="svc-card__icon"><Icon name={s.icon} /></span>
            <H>{s.name}</H>
            <p>{s.short}</p>
            <span className="svc-card__more">Learn more <Icon name="arrow" /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

export function TrustRow() {
  const items = [
    ['star', `${business.experience} years`, 'of insulation experience'],
    ['clipboard', 'Free estimates', 'Clear price, in writing'],
    ['bolt', 'Emergency service', 'After-hours when you need it'],
    ['steel', 'Foam + steel', 'We build it and seal it'],
  ]
  return (
    <div className="trust">
      {items.map(([icon, t, s]) => (
        <div key={t} className="trust__item">
          <Icon name={icon} />
          <span><strong>{t}</strong><small>{s}</small></span>
        </div>
      ))}
    </div>
  )
}

export function Benefits() {
  const items = [
    ['bolt', 'Lower energy bills', 'Stop paying to cool air that leaks straight back outside.'],
    ['thermo', 'Steady temperatures', 'No more hot upstairs bedroom or freezing back room.'],
    ['drop', 'Less humidity', 'Block the muggy outside air that makes a house feel sticky.'],
    ['sound', 'A quieter building', 'Foam soaks up road noise, rain on metal roofs and room-to-room sound.'],
    ['shield', 'Moisture & condensation control', 'Keep metal buildings from "raining" and protect what is stored inside.'],
    ['leaf', 'Fewer drafts, dust & pests', 'Sealed gaps mean fewer ways in for dust, bugs and critters.'],
  ]
  return (
    <div className="benefits">
      {items.map(([i, t, d], n) => (
        <Reveal key={t} className="benefit" delay={(n % 3) * 70}>
          <span className="benefit__icon"><Icon name={i} /></span>
          <h3>{t}</h3>
          <p>{d}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function CtaBand({ title = 'Ready to seal it tight?', text = 'Get a free estimate with a clear recommendation and a price in writing.' }) {
  return (
    <section className="cta-band">
      <div className="cta-band__foam" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__btns">
          <CallButton className="btn btn--dark" />
          <Link to="/contact" className="btn btn--outline-dark">Free estimate</Link>
        </div>
      </div>
    </section>
  )
}
