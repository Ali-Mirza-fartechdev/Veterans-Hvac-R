import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, SplitText, prefersReduced, isDesktop, isFinePointer, OVER } from './motion'

/**
 * Declarative scroll choreography. Pages stay clean — they just tag markup:
 *
 *  data-split="mask"     headline: line-by-line masked rise (SplitText)
 *  data-split="fade"     paragraph: soft line fade/rise
 *  data-reveal           element: fade + rise   (data-delay="0.1")
 *  data-reveal="clip"    element: clip-path wipe from bottom (media)
 *  data-stagger          parent: its direct children rise in sequence
 *  data-line             hairline draws left→right
 *  data-count="98"       number counts up (data-suffix, data-prefix, data-decimals)
 *  data-parallax="0.12"  scroll-scrubbed drift (fraction of element height)
 *  data-scrub-fill       element scales on Y/X by scroll progress through its parent
 */
export function useReveals(rootRef, deps = []) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReduced()) return
    let ctx
    let cancelled = false

    const run = () => {
      if (cancelled) return
      ctx = gsap.context(() => {
        const start = 'top 88%'

        // 0 — kinetic typography: per-character rise with overshoot + pointer-reactive letters
        root.querySelectorAll('[data-split="kinetic"]').forEach((el) => {
          const delay = parseFloat(el.dataset.delay || 0)
          const hero = el.hasAttribute('data-hero-kin')
          SplitText.create(el, {
            type: 'words,chars',
            wordsClass: 'kin-word',
            charsClass: 'kin-char',
            onSplit(self) {
              el.style.visibility = 'visible'
              const tween = gsap.from(self.chars, {
                yPercent: 125, rotate: 9, opacity: 0, duration: 1.15, ease: 'back.out(2.2)',
                stagger: { each: 0.028, from: 'start' }, delay,
                scrollTrigger: hero ? undefined : { trigger: el, start: 'top 88%', once: true },
              })
              if (el.hasAttribute('data-kin-hover') && isFinePointer()) {
                const setters = self.chars.map((c) => ({ y: gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3.out' }), s: gsap.quickTo(c, 'scale', { duration: 0.5, ease: 'back.out(3)' }) }))
                let raf = 0
                const move = (e) => {
                  cancelAnimationFrame(raf)
                  raf = requestAnimationFrame(() => {
                    self.chars.forEach((c, i) => {
                      const r = c.getBoundingClientRect()
                      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
                      const k = Math.max(0, 1 - d / 150)
                      setters[i].y(-k * 14); setters[i].s(1 + k * 0.16)
                    })
                  })
                }
                const leave = () => setters.forEach((q) => { q.y(0); q.s(1) })
                el.addEventListener('pointermove', move)
                el.addEventListener('pointerleave', leave)
                el.dataset.kinBound = '1'
              }
              return tween
            },
          })
        })

        // 1 — headline masks
        root.querySelectorAll('[data-split]:not([data-split="kinetic"])').forEach((el) => {
          const mode = el.dataset.split
          const delay = parseFloat(el.dataset.delay || 0)
          SplitText.create(el, {
            type: 'lines',
            mask: mode === 'mask' ? 'lines' : undefined,
            linesClass: 'split-line',
            autoSplit: true,
            onSplit(self) {
              el.style.visibility = 'visible'
              return gsap.from(self.lines, {
                yPercent: mode === 'mask' ? 108 : 0,
                y: mode === 'mask' ? 0 : 18,
                opacity: mode === 'mask' ? 1 : 0,
                duration: mode === 'mask' ? 1.15 : 0.9,
                ease: 'vd',
                stagger: mode === 'mask' ? 0.09 : 0.07,
                delay,
                scrollTrigger: { trigger: el, start, once: true },
              })
            },
          })
        })

        // 2 — generic reveals
        root.querySelectorAll('[data-reveal]').forEach((el) => {
          const delay = parseFloat(el.dataset.delay || 0)
          if (el.dataset.reveal === 'clip') {
            gsap.fromTo(
              el,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'vd', delay, onComplete: () => { el.style.clipPath = 'none' },
                scrollTrigger: { trigger: el, start: 'top 90%', once: true } }
            )
            const inner = el.querySelector('[data-clip-inner]')
            if (inner)
              gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'vd', delay,
                scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
          } else {
            gsap.fromTo(
              el,
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 1, ease: 'vd', delay, clearProps: 'transform',
                scrollTrigger: { trigger: el, start, once: true } }
            )
          }
        })

        // 3 — staggered groups
        root.querySelectorAll('[data-stagger]').forEach((parent) => {
          const gap = parseFloat(parent.dataset.stagger || 0.09)
          gsap.fromTo(
            parent.children,
            { opacity: 0, y: 48, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 1, ease: OVER, stagger: gap, clearProps: 'transform',
              scrollTrigger: { trigger: parent, start: 'top 85%', once: true } }
          )
        })

        // 4 — hairlines
        root.querySelectorAll('[data-line]').forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.4, ease: 'vdInOut', transformOrigin: 'left center',
              scrollTrigger: { trigger: el, start: 'top 92%', once: true } }
          )
        })

        // 5 — counters
        root.querySelectorAll('[data-count]').forEach((el) => {
          const end = parseFloat(el.dataset.count)
          const dec = parseInt(el.dataset.decimals || 0, 10)
          const pre = el.dataset.prefix || ''
          const suf = el.dataset.suffix || ''
          const o = { v: 0 }
          const fmt = (v) => pre + v.toFixed(dec) + suf
          el.textContent = fmt(0)
          gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out',
            onUpdate: () => (el.textContent = fmt(o.v)),
            scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
        })

        // 6 — parallax (desktop only; cheap & subtle)
        if (isDesktop()) {
          root.querySelectorAll('[data-parallax]').forEach((el) => {
            const amt = parseFloat(el.dataset.parallax)
            gsap.fromTo(el, { yPercent: -amt * 100 }, { yPercent: amt * 100, ease: 'none',
              scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } })
          })
        }

        // 6b — velocity skew: elements tagged data-skew lean into the scroll direction
        const skewEls = root.querySelectorAll('[data-skew]')
        if (skewEls.length) {
          const set = gsap.quickSetter(skewEls, 'skewX', 'deg')
          const clamp = gsap.utils.clamp(-9, 9)
          const proxy = { v: 0 }
          ScrollTrigger.create({
            onUpdate: (self) => {
              const v = clamp(self.getVelocity() / -260)
              if (Math.abs(v) > Math.abs(proxy.v)) {
                proxy.v = v
                gsap.to(proxy, { v: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)', overwrite: true, onUpdate: () => set(proxy.v) })
              }
            },
          })
        }

        // 7 — scrubbed fills (progress rails)
        root.querySelectorAll('[data-scrub-fill]').forEach((el) => {
          const axis = el.dataset.scrubFill === 'x' ? 'scaleX' : 'scaleY'
          gsap.fromTo(el, { [axis]: 0 }, { [axis]: 1, ease: 'none',
            transformOrigin: axis === 'scaleX' ? 'left center' : 'center top',
            scrollTrigger: { trigger: el.closest('.steps') || el.parentElement, start: 'top 72%', end: 'bottom 60%', scrub: 0.4 } })
        })
      }, root)

      ScrollTrigger.refresh()
    }

    // Wait for fonts (SplitText needs final metrics) and for the preloader / page curtain to lift
    const gate = window.__vdReady
      ? new Promise((r) => setTimeout(r, window.__vdNav ? 700 : 0))
      : new Promise((r) => window.addEventListener('vd:ready', r, { once: true }))
    Promise.all([document.fonts.ready, gate]).then(run)
    return () => {
      cancelled = true
      ctx && ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
