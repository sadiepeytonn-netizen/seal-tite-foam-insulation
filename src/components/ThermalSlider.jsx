import { useEffect, useRef, useState } from 'react'
import { Icon } from './ui.jsx'

// "Thermal camera" before/after of a house. Left of the handle: an uninsulated
// house glowing with heat loss. Right: the same house sealed with spray foam.
// Auto-sweeps until the visitor grabs it; keyboard accessible via the range input.

const W = 600, H = 440

function House({ mode }) {
  const hot = mode === 'hot'
  const id = s => `${mode}-${s}`
  return (
    <g>
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hot ? '#1a0630' : '#060b2a'} />
          <stop offset="1" stopColor={hot ? '#2c0b46' : '#0b1844'} />
        </linearGradient>
        <linearGradient id={id('body')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hot ? '#e2401f' : '#28307a'} />
          <stop offset="1" stopColor={hot ? '#8e1d6b' : '#1a2365'} />
        </linearGradient>
        <linearGradient id={id('roof')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hot ? '#ffe36b' : '#3b3d96'} />
          <stop offset="1" stopColor={hot ? '#ff7a12' : '#2a2f84'} />
        </linearGradient>
        <filter id={id('blur')} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
        <filter id={id('soft')} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id('sky')})`} />
      {/* ground */}
      <rect y="398" width={W} height="42" fill={hot ? '#3a0f4f' : '#0f1d52'} />
      {/* house mass */}
      <g filter={`url(#${id('soft')})`}>
        <polygon points="60,232 300,72 540,232" fill={`url(#${id('roof')})`} />
        <rect x="92" y="226" width="416" height="174" fill={`url(#${id('body')})`} />
        <rect x="430" y="96" width="38" height="80" fill={hot ? '#ff9a1f' : '#323a8c'} />
      </g>
      {/* heat leaks */}
      <g filter={`url(#${id('blur')})`} opacity={hot ? 1 : 0.55}>
        {hot ? (
          <>
            <ellipse cx="300" cy="150" rx="150" ry="55" fill="#fff6c2" opacity=".85" />
            <ellipse cx="300" cy="232" rx="240" ry="14" fill="#ffd23f" />
            <rect x="130" y="262" width="80" height="74" rx="6" fill="#ffd23f" />
            <rect x="390" y="262" width="80" height="74" rx="6" fill="#ffe15a" />
            <rect x="262" y="300" width="76" height="100" rx="6" fill="#ff9d1f" />
            <rect x="92" y="226" width="20" height="174" fill="#ff6a1a" />
            <rect x="488" y="226" width="20" height="174" fill="#ff6a1a" />
            <ellipse cx="449" cy="100" rx="30" ry="20" fill="#fff3a8" />
          </>
        ) : (
          <>
            <rect x="130" y="262" width="80" height="74" rx="6" fill="#5b4bb8" />
            <rect x="390" y="262" width="80" height="74" rx="6" fill="#5b4bb8" />
            <rect x="262" y="300" width="76" height="100" rx="6" fill="#4b3fa6" />
          </>
        )}
      </g>
      {/* crisp outline over the thermal blur */}
      <g fill="none" stroke={hot ? 'rgba(255,240,200,.35)' : 'rgba(170,200,255,.35)'} strokeWidth="1.5">
        <polyline points="60,232 300,72 540,232" />
        <rect x="92" y="226" width="416" height="174" />
        <rect x="140" y="270" width="62" height="58" /><line x1="171" y1="270" x2="171" y2="328" />
        <rect x="398" y="270" width="62" height="58" /><line x1="429" y1="270" x2="429" y2="328" />
        <rect x="270" y="306" width="60" height="94" />
        <polygon points="282,176 318,176 300,150" />
        <rect x="430" y="96" width="38" height="80" />
      </g>
      {/* heat shimmer lines rising off the hot roof */}
      {hot && (
        <g className="shimmer" stroke="#ffcf6b" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".7">
          <path d="M220 70 q10 -14 0 -28 t0 -28" /><path d="M300 40 q10 -14 0 -28" /><path d="M380 70 q10 -14 0 -28 t0 -28" />
        </g>
      )}
    </g>
  )
}

export default function ThermalSlider() {
  const [x, setX] = useState(50)
  const [touched, setTouched] = useState(false)
  const box = useRef(null)
  const dragging = useRef(false)

  // gentle auto-sweep until the visitor interacts
  useEffect(() => {
    if (touched) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let raf, t0 = performance.now()
    const tick = now => {
      const t = (now - t0) / 1000
      setX(50 + Math.sin(t * 0.9) * 26)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [touched])

  const fromEvent = e => {
    const r = box.current.getBoundingClientRect()
    setX(Math.min(97, Math.max(3, ((e.clientX - r.left) / r.width) * 100)))
  }
  const down = e => { dragging.current = true; setTouched(true); box.current.setPointerCapture?.(e.pointerId); fromEvent(e) }
  const move = e => { if (dragging.current) fromEvent(e) }
  const up = () => { dragging.current = false }

  const split = (x / 100) * W
  const hotTemp = 138, coolTemp = 84
  return (
    <figure className="thermal">
      <div className="thermal__chrome">
        <span className="thermal__rec"><i /> THERMAL VIEW</span>
        <span>Illustration</span>
      </div>
      <div ref={box} className="thermal__stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Thermal illustration of a house. Without spray foam the roof, walls and windows glow hot; with spray foam the house stays cool.">
          <defs>
            <clipPath id="clip-hot"><rect x="0" y="0" width={split} height={H} /></clipPath>
            <clipPath id="clip-cool"><rect x={split} y="0" width={W - split} height={H} /></clipPath>
          </defs>
          <g clipPath="url(#clip-hot)"><House mode="hot" /></g>
          <g clipPath="url(#clip-cool)"><House mode="cool" /></g>
          {/* crosshair */}
          <g className="thermal__cross" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" fill="none">
            <path d="M285 150h-12M315 150h12M300 135v-12M300 165v12" />
          </g>
        </svg>
        <div className="thermal__tag thermal__tag--hot" style={{ opacity: x > 22 ? 1 : 0 }}>
          <strong>{hotTemp}°F</strong><span>Attic · no foam</span>
        </div>
        <div className="thermal__tag thermal__tag--cool" style={{ opacity: x < 78 ? 1 : 0 }}>
          <strong>{coolTemp}°F</strong><span>Attic · Seal Tite foam</span>
        </div>
        <div className="thermal__handle" style={{ left: `${x}%` }} aria-hidden="true">
          <span className="thermal__knob"><Icon name="drag" /></span>
        </div>
        <input className="thermal__range" type="range" min="3" max="97" value={Math.round(x)} aria-label="Compare without and with spray foam"
          onChange={e => { setTouched(true); setX(+e.target.value) }} />
      </div>
      <figcaption className="thermal__scale">
        <span>Cool</span><i aria-hidden="true" /><span>Hot</span>
        <em>{touched ? 'Drag to compare' : 'Drag the slider'}</em>
      </figcaption>
    </figure>
  )
}
