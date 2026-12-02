import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { business } from '../data/business.js'
import ContactForm from './ContactForm.jsx'
import { Icon } from './ui.jsx'

// Desktop: cursor leaves through the top of the window. Mobile: fast scroll
// back to the top after a while on the site. Shows once per session.
export default function ExitIntent() {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('stfi_exit') === '1' || sessionStorage.getItem('stfi_lead') === '1' } catch {}
    if (seen || pathname === '/contact') return
    const start = Date.now()
    const armed = () => Date.now() - start > 6000
    const trigger = () => {
      try { if (sessionStorage.getItem('stfi_lead') === '1') return; sessionStorage.setItem('stfi_exit', '1') } catch {}
      setShow(true); cleanup()
    }
    const onMouseOut = e => { if (!e.relatedTarget && e.clientY <= 8 && armed()) trigger() }
    let lastY = window.scrollY, lastT = Date.now()
    const onScroll = () => {
      const y = window.scrollY, t = Date.now()
      const v = (lastY - y) / Math.max(1, t - lastT)
      if (window.innerWidth < 900 && Date.now() - start > 25000 && v > 2.2 && y < 1200) trigger()
      lastY = y; lastT = t
    }
    document.addEventListener('mouseout', onMouseOut)
    window.addEventListener('scroll', onScroll, { passive: true })
    function cleanup() {
      document.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('scroll', onScroll)
    }
    return cleanup
  }, [pathname])

  useEffect(() => {
    if (!show) return
    const onKey = e => e.key === 'Escape' && setShow(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="exit" role="dialog" aria-modal="true" aria-labelledby="exit-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="exit__backdrop" onClick={() => setShow(false)} />
          <motion.div className="exit__card" initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }} transition={{ type: 'spring', damping: 24, stiffness: 260 }}>
            <button className="exit__close" onClick={() => setShow(false)} aria-label="Close"><Icon name="close" /></button>
            <div className="exit__head">
              <div className="exit__thermo" aria-hidden="true"><span /></div>
              <p className="eyebrow">Before you go</p>
              <h2 id="exit-title">Still paying to cool the attic?</h2>
              <p>Leave your name and number and we'll call you back to set up a free estimate. No pressure.</p>
            </div>
            <ContactForm compact source="Exit popup" />
            <div className="exit__alt">
              <a href={business.phoneHref}><Icon name="phone" /> Call now</a>
              <a href={business.smsHref}><Icon name="sms" /> Text us</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
