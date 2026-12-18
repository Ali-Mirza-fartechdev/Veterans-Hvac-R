import { createContext, useCallback, useContext, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, prefersReduced } from './motion'
import { scrollToTarget, state } from './scroll'

const Ctx = createContext({ go: () => {} })
export const useGo = () => useContext(Ctx).go

export const ROUTE_LABELS = {
  '/': 'Home',
  '/about': 'About Us',
  '/services': 'Services',
  '/contact': 'Contact Us',
}

// Liquid curtain: a wavy SVG edge sweeps up over the page, then lifts off the other way.
const cover = (y, b) => `M0 100 L0 ${y} Q50 ${y - b} 100 ${y} L100 100 Z`
const reveal = (y, b) => `M0 0 L100 0 L100 ${y} Q50 ${y + b} 0 ${y} Z`

export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const root = useRef(null)
  const path = useRef(null)
  const mark = useRef(null)
  const busy = useRef(false)
  const pendingHash = useRef('')
  const first = useRef(true)

  const jumpHash = useCallback((h) => {
    if (!h) return
    setTimeout(() => scrollToTarget(h.startsWith('#') ? h : `#${h}`, { offset: -90 }), 60)
  }, [])

  const go = useCallback(
    (to) => {
      const [p, h] = to.split('#')
      if (h === 'schedule') {
        window.dispatchEvent(new Event('vd:schedule'))
        return
      }
      const target = p || pathname
      if (target === pathname) {
        h ? jumpHash(h) : scrollToTarget(0)
        return
      }
      if (busy.current) return
      pendingHash.current = h || ''
      if (prefersReduced()) {
        navigate(target)
        return
      }
      busy.current = true
      window.__vdNav = true
      const o = { y: 100, b: 0 }
      const draw = () => path.current.setAttribute('d', cover(o.y, o.b))
      gsap.set(root.current, { display: 'block' })
      gsap.set(mark.current, { opacity: 0, scale: 0.6 })
      draw()
      gsap
        .timeline({ onComplete: () => navigate(target) })
        .to(o, { y: 0, duration: 0.85, ease: 'power3.inOut', onUpdate: draw }, 0)
        .to(o, { b: 46, duration: 0.42, ease: 'power2.out', onUpdate: draw }, 0)
        .to(o, { b: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)', onUpdate: draw }, 0.42)
        .to(mark.current, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)' }, 0.55)
    },
    [navigate, pathname, jumpHash]
  )

  // Play the reveal half after the new route has mounted
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    state.lenis ? state.lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0)
    if (!busy.current) {
      jumpHash(pendingHash.current || hash)
      pendingHash.current = ''
      return
    }
    const o = { y: 100, b: 0 }
    const draw = () => path.current.setAttribute('d', reveal(o.y, o.b))
    path.current.setAttribute('d', reveal(100, 0))
    gsap
      .timeline({
        delay: 0.2,
        onComplete: () => {
          busy.current = false
          gsap.set(root.current, { display: 'none' })
          jumpHash(pendingHash.current)
          pendingHash.current = ''
        },
      })
      .to(mark.current, { opacity: 0, scale: 1.25, duration: 0.35, ease: 'power2.in' }, 0)
      .to(o, { y: 0, duration: 0.9, ease: 'power3.inOut', onUpdate: draw }, 0.1)
      .to(o, { b: 40, duration: 0.45, ease: 'power2.out', onUpdate: draw }, 0.1)
      .to(o, { b: 0, duration: 0.5, ease: 'power2.inOut', onUpdate: draw }, 0.55)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div ref={root} className="curtain" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="curtain__svg">
          <path ref={path} d={cover(100, 0)} />
        </svg>
        <img ref={mark} className="curtain__mark" src="/images/mark.png" alt="" />
      </div>
    </Ctx.Provider>
  )
}
