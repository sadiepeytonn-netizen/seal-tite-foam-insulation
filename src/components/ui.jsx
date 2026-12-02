import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { business } from '../data/business.js'

export function Logo({ className = 'logo' }) {
  return <img className={className} src="/logo-seal-tite.webp" alt="Seal Tite Foam Insulation" width="400" height="323" />
}

/* Reveal-on-scroll. Content stays visible without JS (SEO-safe). */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

export function CallButton({ className = 'btn btn--gold', label }) {
  return <a href={business.phoneHref} className={className}><Icon name="phone" /> {label || business.phone}</a>
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([name, to], i) => (
          <li key={to}>{i < items.length - 1 ? <Link to={to}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function Faq({ items, title = 'Frequently asked questions', id = 'faq' }) {
  return (
    <section className="faq" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {items.map(([q, a]) => (
        <details key={q} className="faq__item">
          <summary><h3>{q}</h3><span className="faq__plus" aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}

/* Inline SVG icon set: no external requests. */
const paths = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  sms: 'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zM8 10h.01M12 10h.01M16 10h.01',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  home: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  building: 'M4 21V5l8-2v18M12 7h8v14M7 8h2M7 12h2M7 16h2M15 11h2M15 15h2M2 21h20',
  warehouse: 'M2 21V9l10-5 10 5v12M6 21v-8h12v8M6 16h12',
  barn: 'M3 21V10l4-5h10l4 5v11M3 10h18M9 21v-6h6v6M9 15l6 6M15 15l-6 6',
  cells: 'M7 7a3 3 0 1 0 0 .01M17 6a3 3 0 1 0 0 .01M12 14a3 3 0 1 0 0 .01M5 17a2 2 0 1 0 0 .01M19 16a2 2 0 1 0 0 .01',
  shield: 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z',
  crawl: 'M3 9l9-6 9 6M5 9v6h14V9M3 15h18M6 15v5M12 15v5M18 15v5',
  leaf: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7',
  rv: 'M2 17V7a2 2 0 0 1 2-2h12l5 5v7M2 17h20M7 17a2 2 0 1 0 0 .01M17 17a2 2 0 1 0 0 .01M6 9h4M13 9h3',
  container: 'M2 7h20v11H2zM6 7v11M10 7v11M14 7v11M18 7v11',
  steel: 'M3 21V11l9-7 9 7v10M3 21h18M7 21v-7M12 21v-9M17 21v-7',
  boat: 'M2 18c2 2 4 2 6 0s4-2 6 0 4 2 6 0M4 14l2-6h12l2 6M8 8V4h8v4',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  sound: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
  thermo: 'M10 4a2 2 0 1 1 4 0v10a4 4 0 1 1-4 0zM12 9v7',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  clipboard: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12l2.5 2.5L16 9',
  drag: 'M8 9l-3 3 3 3M16 9l3 3-3 3M5 12h14',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L21 21',
}
export function Icon({ name, className = '' }) {
  const filled = ['phone', 'pin', 'star', 'bolt'].includes(name)
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
