import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { foamTypes } from '../data/content.js'
import { Icon } from './ui.jsx'

// Microscope view of foam cells. Open cell: broken cell walls, air drifts
// through. Closed cell: sealed bubbles, air and moisture bounce off.

// deterministic pseudo-random so server and client render identically
const rand = s => { const x = Math.sin(s * 9301 + 49297) * 233280; return x - Math.floor(x) }
const cells = []
for (let row = 0; row < 6; row++) {
  for (let col = 0; col < 8; col++) {
    const i = row * 8 + col
    cells.push({
      cx: 30 + col * 50 + (row % 2) * 25 + (rand(i) - 0.5) * 10,
      cy: 30 + row * 44 + (rand(i + 99) - 0.5) * 8,
      r: 22 + rand(i + 7) * 6,
      gap: rand(i + 3) * 360,
    })
  }
}

function Micro({ type }) {
  const open = type === 'open'
  return (
    <svg viewBox="0 0 420 280" className={`micro micro--${type}`} role="img" aria-label={open ? 'Open cell foam: cell walls are broken so air moves between cells' : 'Closed cell foam: every cell is sealed so air and moisture are blocked'}>
      <defs>
        <radialGradient id={`cellfill-${type}`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor={open ? '#fff6dc' : '#fde9b0'} stopOpacity={open ? '.06' : '.55'} />
          <stop offset="1" stopColor={open ? '#f2c96b' : '#d99a2b'} stopOpacity={open ? '0' : '.35'} />
        </radialGradient>
      </defs>
      <rect width="420" height="280" rx="12" fill="#14161b" />
      {cells.map((c, i) => (
        <g key={i}>
          <circle cx={c.cx} cy={c.cy} r={c.r} fill={`url(#cellfill-${type})`} />
          <circle cx={c.cx} cy={c.cy} r={c.r} fill="none" stroke={open ? '#e9c56f' : '#f3cf72'} strokeWidth={open ? 1.6 : 2.6}
            strokeDasharray={open ? `${c.r * 0.9} ${c.r * 1.3} ${c.r * 1.1} ${c.r * 1.1}` : 'none'}
            transform={`rotate(${c.gap} ${c.cx} ${c.cy})`} opacity={open ? 0.8 : 1} />
          {!open && <circle cx={c.cx - c.r * 0.35} cy={c.cy - c.r * 0.4} r={c.r * 0.16} fill="#fff" opacity=".35" />}
        </g>
      ))}
      {/* air / moisture particles */}
      <g className={open ? 'air air--flow' : 'air air--blocked'}>
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx="0" cy={22 + i * 18} r="3.2" style={{ animationDelay: `${(i * 0.37) % 3}s` }} />
        ))}
      </g>
      {!open && <rect x="0" y="0" width="6" height="280" fill="#7cc4ff" opacity=".25" />}
    </svg>
  )
}

export default function CellCompare({ compact = false }) {
  const [type, setType] = useState('open')
  const f = foamTypes[type]
  return (
    <div className={`cells ${compact ? 'cells--compact' : ''}`}>
      <div className="cells__tabs" role="tablist" aria-label="Foam type">
        {Object.entries(foamTypes).map(([k, v]) => (
          <button key={k} role="tab" aria-selected={type === k} className={type === k ? 'is-on' : ''} onClick={() => setType(k)}>
            {v.name}
            {type === k && <motion.span layoutId="cell-tab" className="cells__tab-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          </button>
        ))}
      </div>
      <div className="cells__body">
        <div className="cells__visual">
          <AnimatePresence mode="wait">
            <motion.div key={type} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <Micro type={type} />
            </motion.div>
          </AnimatePresence>
          <p className="cells__caption"><Icon name="search" /> Magnified view: {type === 'open' ? 'air moves through broken cell walls' : 'sealed cells block air and moisture'}</p>
        </div>
        <div className="cells__info">
          <h3>{f.name} <small>{f.tagline}</small></h3>
          <dl className="cells__stats">
            {f.stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <h4>Best for</h4>
          <ul className="checks">{f.best.map(b => <li key={b}><Icon name="check" /> {b}</li>)}</ul>
          {!compact && <ThicknessBars />}
        </div>
      </div>
    </div>
  )
}

export function ThicknessBars() {
  // inches needed for roughly R-19, using mid-range R-values
  const rows = [['Closed cell', 19 / 6.5, 'closed'], ['Open cell', 19 / 3.7, 'open'], ['Fiberglass batt', 19 / 3.1, 'glass']]
  const max = 7
  return (
    <div className="thick">
      <h4>Inches needed for about R-19</h4>
      {rows.map(([n, v, k]) => (
        <div key={n} className="thick__row">
          <span>{n}</span>
          <div className="thick__track"><motion.i className={`thick__bar thick__bar--${k}`} initial={{ width: 0 }} whileInView={{ width: `${(v / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }} /></div>
          <strong>{v.toFixed(1)}″</strong>
        </div>
      ))}
      <p className="muted small">Approximate, using typical R-values per inch. Air sealing is where spray foam really pulls ahead.</p>
    </div>
  )
}
