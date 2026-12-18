import { useEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { state } from '../lib/scroll'

/** Kinetic marquee — drifts constantly, speeds up and reverses with scroll velocity. */
export default function Marquee({ items, className = '' }) {
  const track = useRef(null)
  useEffect(() => {
    const el = track.current
    if (!el || prefersReduced()) return
    let x = 0
    let boost = 0
    const tick = (_, dt) => {
      const half = el.scrollWidth / 2
      const v = state.velocity || 0
      boost += (Math.max(-60, Math.min(60, v)) - boost) * 0.08
      x -= (0.06 + Math.abs(boost) * 0.05) * dt * (boost < -1 ? -1 : 1)
      if (x <= -half) x += half
      if (x > 0) x -= half
      el.style.transform = `translate3d(${x}px,0,0)`
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])
  const row = items.map((t, i) => (
    <span className="marquee__item" key={i}>{t}<i className="marquee__star" aria-hidden="true" /></span>
  ))
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track" ref={track}>{row}{row}{row}{row}</div>
    </div>
  )
}
