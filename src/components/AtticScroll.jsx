import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { atticStages } from '../data/content.js'

// Scroll-driven attic cutaway. Progress 0→1 runs four stages:
//   0.00–0.25  heat pours through the roof deck
//   0.25–0.55  spray rig travels the underside of the deck laying foam
//   0.55–0.78  foam expands to fill the rafter bays
//   0.78–1.00  sealed: heat deflects, attic and house cool down

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (v, a, b) => clamp((v - a) / (b - a))

// Roof geometry (viewBox 1000 x 620)
const EAVE_L = [60, 300], APEX = [500, 82], EAVE_R = [940, 300]
const DECK = 10 // half deck thickness
const nL = [0.444, 0.896], nR = [-0.444, 0.896] // inward normals
const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const N = 24 // foam blobs per slope
const BAY = 30 // rafter depth (foam fills to this)

// ordered foam points: left slope bottom→apex, then right slope apex→bottom
const foamPts = []
for (let i = 0; i < N; i++) {
  const t = 0.05 + (i / (N - 1)) * 0.92
  const [x, y] = along(EAVE_L, APEX, t)
  foamPts.push({ x: x + nL[0] * DECK, y: y + nL[1] * DECK, n: nL, k: foamPts.length })
}
for (let i = 0; i < N; i++) {
  const t = 0.03 + (i / (N - 1)) * 0.92
  const [x, y] = along(APEX, EAVE_R, t)
  foamPts.push({ x: x + nR[0] * DECK, y: y + nR[1] * DECK, n: nR, k: foamPts.length })
}
const TOTAL = foamPts.length

function Blob({ pt, spray, expand }) {
  const r = useTransform([spray, expand], ([s, e]) => {
    const appear = clamp(s * (TOTAL + 2) - pt.k)
    const base = 7 * appear
    return base + e * appear * (BAY / 2 + 3 - 7) + (pt.k % 3) * 0.6 * e
  })
  const off = useTransform(r, v => v * 0.85)
  const cx = useTransform(off, o => pt.x + pt.n[0] * o)
  const cy = useTransform(off, o => pt.y + pt.n[1] * o)
  return <motion.circle cx={cx} cy={cy} r={r} />
}

function HeatRay({ d, inside, bounce, p, sealed, delay }) {
  const inOp = useTransform(sealed, s => 1 - s)
  return (
    <g>
      <path d={d} className="ray ray--out" style={{ animationDelay: `${delay}s` }} />
      <motion.path d={inside} className="ray ray--in" style={{ opacity: inOp, animationDelay: `${delay}s` }} />
      <motion.path d={bounce} className="ray ray--bounce" style={{ opacity: sealed }} />
    </g>
  )
}

const deckY = x => (x <= 500 ? 300 - (x - 60) * 218 / 440 : 82 + (x - 500) * 218 / 440)
const wave = (x, y1, y2, amp = 7) => {
  const n = Math.max(2, Math.round((y2 - y1) / 34))
  const h = (y2 - y1) / n
  let d = `M${x} ${y1}`
  for (let i = 0; i < n; i++) d += ` Q${x + (i % 2 ? -amp : amp)} ${y1 + h * i + h / 2} ${x} ${y1 + h * (i + 1)}`
  return d
}
const rays = [170, 290, 400, 610, 740, 860].map(x => {
  const y = deckY(x), dir = x < 500 ? -1 : 1
  return {
    d: wave(x, Math.max(-10, y - 190), y - 16),
    inside: wave(x, y + 14, 288, 6),
    bounce: `M${x} ${y - 16} Q${x + dir * 20} ${y - 60} ${x + dir * 70} ${y - 96}`,
  }
})

export function AtticSvg({ p }) {
  const spray = useTransform(p, v => seg(v, 0.27, 0.55))
  const expand = useTransform(p, v => seg(v, 0.55, 0.78))
  const sealed = useTransform(p, v => seg(v, 0.74, 0.92))

  const atticFill = useTransform(p, [0, 0.2, 0.72, 0.95], ['rgba(255,92,31,.18)', 'rgba(255,92,31,.42)', 'rgba(255,120,60,.25)', 'rgba(70,160,255,.14)'])
  const roomFill = useTransform(p, [0, 0.25, 0.75, 1], ['rgba(255,130,60,.10)', 'rgba(255,110,40,.24)', 'rgba(255,140,80,.14)', 'rgba(80,170,255,.12)'])
  const ductFill = useTransform(p, [0, 0.25, 0.8, 1], ['#c98b5d', '#e0703a', '#c98b5d', '#7fb5d9'])
  const glowOp = useTransform(p, [0, 0.2, 0.8, 1], [0.35, 0.9, 0.5, 0.15])
  const sunGlow = useTransform(p, [0, 1], [1, 0.85])

  return (
    <svg viewBox="0 0 1000 620" className="attic-svg" role="img" aria-labelledby="attic-svg-title">
      <title id="attic-svg-title">Cutaway of a house attic: heat passes through the roof until spray foam is applied to the underside of the roof deck, then the attic and home cool down.</title>
      <defs>
        <filter id="goo" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
          <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="g" />
          <feComposite in="SourceGraphic" in2="g" operator="atop" />
        </filter>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4c2" /><stop offset=".35" stopColor="#ffc53d" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="foam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7dc" /><stop offset="1" stopColor="#f0d58f" />
        </linearGradient>
        <linearGradient id="cone" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff2c4" stopOpacity=".95" /><stop offset="1" stopColor="#fff2c4" stopOpacity=".05" />
        </linearGradient>
        <pattern id="shingle" width="22" height="10" patternUnits="userSpaceOnUse">
          <rect width="22" height="10" fill="#2c3039" /><path d="M0 9.5h22M11 0v5" stroke="#1b1e24" strokeWidth="1.2" />
        </pattern>
        <clipPath id="atticClip"><polygon points={`${EAVE_L.join(',')} ${APEX.join(',')} ${EAVE_R.join(',')}`} /></clipPath>
      </defs>

      {/* sun */}
      <motion.circle cx="90" cy="70" r="120" fill="url(#sun)" style={{ opacity: sunGlow }} />

      {/* living space */}
      <rect x="120" y="300" width="760" height="262" fill="#1a1d24" />
      <motion.rect x="120" y="300" width="760" height="262" style={{ fill: roomFill }} />
      <g className="room-details" stroke="rgba(255,255,255,.14)" strokeWidth="2" fill="none">
        <rect x="190" y="380" width="120" height="96" rx="4" /><path d="M250 380v96M190 428h120" />
        <rect x="660" y="380" width="120" height="96" rx="4" /><path d="M720 380v96M660 428h120" />
        <path d="M410 562v-110h90v110" /><circle cx="488" cy="510" r="3" fill="rgba(255,255,255,.3)" />
        <path d="M560 440h70v-40h-70zM575 400v-12h40v12" />
      </g>
      {/* thermostat */}
      <g transform="translate(590 340)">
        <rect width="44" height="30" rx="5" fill="#0d0f14" stroke="rgba(255,255,255,.2)" />
        <Thermostat p={p} />
      </g>

      {/* ground */}
      <rect x="0" y="562" width="1000" height="58" fill="#14110d" />
      <path d="M0 562h1000" stroke="#3a2f22" strokeWidth="3" />

      {/* walls */}
      <rect x="112" y="300" width="10" height="262" fill="#3b4150" />
      <rect x="878" y="300" width="10" height="262" fill="#3b4150" />

      {/* attic air */}
      <g clipPath="url(#atticClip)">
        <motion.rect x="0" y="0" width="1000" height="300" style={{ fill: atticFill }} />
        <motion.ellipse cx="500" cy="200" rx="300" ry="90" fill="#ff6a1a" style={{ opacity: glowOp }} filter="blur(30px)" className="attic-glow" />
        {/* rafters */}
        <g stroke="#6b5640" strokeWidth="6" strokeLinecap="round">
          {[0.12, 0.27, 0.42, 0.57, 0.72, 0.87].map(t => {
            const [x, y] = along(EAVE_L, APEX, t)
            return <line key={'l' + t} x1={x + nL[0] * DECK} y1={y + nL[1] * DECK} x2={x + nL[0] * (DECK + BAY)} y2={y + nL[1] * (DECK + BAY)} />
          })}
          {[0.13, 0.28, 0.43, 0.58, 0.73, 0.88].map(t => {
            const [x, y] = along(APEX, EAVE_R, t)
            return <line key={'r' + t} x1={x + nR[0] * DECK} y1={y + nR[1] * DECK} x2={x + nR[0] * (DECK + BAY)} y2={y + nR[1] * (DECK + BAY)} />
          })}
        </g>
        {/* foam */}
        <g filter="url(#goo)" fill="url(#foam)">
          {foamPts.map(pt => <Blob key={pt.k} pt={pt} spray={spray} expand={expand} />)}
        </g>
        {/* ductwork on the attic floor */}
        <motion.rect x="250" y="262" width="500" height="26" rx="13" style={{ fill: ductFill }} stroke="rgba(0,0,0,.35)" strokeWidth="2" />
        <g stroke="rgba(0,0,0,.25)" strokeWidth="2">{[310, 380, 450, 520, 590, 660, 720].map(x => <line key={x} x1={x} y1="263" x2={x} y2="287" />)}</g>
      </g>

      {/* ceiling joists / attic floor */}
      <rect x="60" y="296" width="880" height="8" fill="#5a4936" />

      {/* roof deck + shingles */}
      <polyline points={`${EAVE_L.join(',')} ${APEX.join(',')} ${EAVE_R.join(',')}`} fill="none" stroke="#8a6d4d" strokeWidth={DECK * 2} strokeLinejoin="round" />
      <polyline points={`${EAVE_L[0] - 8},${EAVE_L[1] - 14} ${APEX[0]},${APEX[1] - 22} ${EAVE_R[0] + 8},${EAVE_R[1] - 14}`} fill="none" stroke="url(#shingle)" strokeWidth="14" strokeLinejoin="round" />

      {/* heat rays */}
      <g className="rays">
        {rays.map((r, i) => <HeatRay key={i} {...r} p={p} sealed={sealed} delay={i * 0.35} />)}
      </g>

      <SprayRig p={p} />

      {/* labels */}
      <g className="svg-label">
        <text x="140" y="560" dy="-8">YOUR HOME</text>
        <text x="500" y="250" textAnchor="middle">ATTIC</text>
        <text x="760" y="255" dy="-10">AC DUCTS</text>
      </g>
    </svg>
  )
}

function SprayRig({ p }) {
  const [v, setV] = useState(0)
  useMotionValueEvent(p, 'change', setV)
  if (v < 0.26 || v > 0.56) return null
  const s = seg(v, 0.27, 0.55)
  const pt = foamPts[Math.floor(clamp(s * TOTAL, 0, TOTAL - 1))]
  const x = pt.x + pt.n[0] * 110, y = Math.min(286, pt.y + pt.n[1] * 110)
  const rot = pt.n[0] > 0 ? -26.6 : 26.6
  const L = Math.max(40, (y - pt.y) / pt.n[1] - 4)
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} className="rig">
      <path d={`M-4 -22 L-${L * 0.3} -${L} L${L * 0.3} -${L} L4 -22 Z`} fill="url(#cone)" className="spray-cone" />
      <g className="spray-mist">{[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={(i - 2.5) * 6} cy={-40 - i * 9} r="2.4" style={{ animationDelay: `${i * 0.08}s` }} />)}</g>
      <rect x="-6" y="-30" width="12" height="20" rx="2" fill="#d6d9e0" />
      <rect x="-13" y="-12" width="26" height="18" rx="4" fill="#e3a72f" stroke="#0e1014" strokeWidth="1.5" />
      <path d="M-4 6 l-5 22 h11 l3-22z" fill="#d6d9e0" />
      <path d="M-2 26 q-34 26 -14 70" stroke="#e3a72f" strokeWidth="5" fill="none" />
      <path d="M5 26 q-26 32 2 70" stroke="#c4473a" strokeWidth="5" fill="none" />
    </g>
  )
}

function Thermostat({ p }) {
  const [t, setT] = useState(80)
  useMotionValueEvent(p, 'change', v => {
    const val = v < 0.25 ? 76 + v / 0.25 * 6 : v < 0.7 ? 82 : 82 - seg(v, 0.7, 1) * 8
    setT(Math.round(val))
  })
  return <text x="22" y="20" textAnchor="middle" className="thermostat" fill={t > 78 ? '#ff8a4c' : '#7cc4ff'}>{t}°</text>
}

function Readouts({ p }) {
  const [v, setV] = useState(0)
  useMotionValueEvent(p, 'change', setV)
  const attic = Math.round(v < 0.25 ? 105 + (v / 0.25) * 33 : v < 0.6 ? 138 : 138 - seg(v, 0.6, 1) * 52)
  const load = v < 0.25 ? 55 + (v / 0.25) * 40 : v < 0.6 ? 95 : 95 - seg(v, 0.6, 1) * 55
  return (
    <div className="readouts" aria-hidden="true">
      <div className={`readout ${attic > 110 ? 'is-hot' : 'is-cool'}`}><small>Attic temp</small><strong>{attic}°F</strong></div>
      <div className="readout readout--bar"><small>AC working</small><span><i style={{ width: `${load}%` }} className={load > 70 ? 'is-hot' : 'is-cool'} /></span><em>{load > 75 ? 'Overtime' : load > 50 ? 'Hard' : 'Easy'}</em></div>
    </div>
  )
}

export default function AtticScroll() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5, restDelta: 0.0005 })
  const done = useMotionValue(1)
  const bar = useTransform(p, [0, 1], ['0%', '100%'])
  const bounds = [0, 0.25, 0.55, 0.78, 1.01]
  useMotionValueEvent(scrollYProgress, 'change', v => setActive(Math.max(0, bounds.findIndex(b => v < b) - 1)))

  if (reduce) {
    return (
      <section className="attic attic--static" id="how-foam-works" aria-labelledby="attic-title">
        <div className="container">
          <p className="eyebrow">Inside your attic</p>
          <h2 id="attic-title" className="section__title section__title--light">What spray foam actually does</h2>
          <div className="attic__frame"><AtticSvg p={done} /></div>
          <ol className="attic__steps attic__steps--all">
            {atticStages.map(s => <li key={s.n}><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
          </ol>
        </div>
      </section>
    )
  }

  const s = atticStages[active]
  return (
    <section className="attic" id="how-foam-works" ref={ref} aria-labelledby="attic-title">
      <div className="attic__sticky">
        <div className="container attic__layout">
          <div className="attic__copy">
            <p className="eyebrow">Inside your attic · scroll</p>
            <h2 id="attic-title" className="section__title section__title--light">What spray foam actually does</h2>
            <div className="attic__progress"><motion.span style={{ width: bar }} /></div>
            <ol className="attic__steps">
              {atticStages.map((st, i) => (
                <li key={st.n} className={i === active ? 'is-active' : i < active ? 'is-done' : ''}>
                  <span>{st.n}</span>
                  <div><h3>{st.title}</h3><p>{st.text}</p></div>
                </li>
              ))}
            </ol>
            <div className="attic__mobile-step" aria-live="polite"><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></div>
          </div>
          <div className="attic__visual">
            <div className="attic__frame">
              <AtticSvg p={p} />
              <Readouts p={p} />
            </div>
            <p className="attic__note">Illustration. Actual temperatures vary by home.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
