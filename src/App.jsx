import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/motion'
import SmoothScroll from './lib/SmoothScroll'
import { TransitionProvider } from './lib/Transition'
import { useReveals } from './lib/useReveals'
import { seoFor } from './seo'
import { services } from './data/site'
import Header from './components/Header'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import EstimateDialog from './components/EstimateDialog'
import ContactDock from './components/ContactDock'
import { LiquidDefs } from './components/Photo'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import FreeEstimate from './pages/FreeEstimate'
import ContentPage from './pages/ContentPage'
import NotFound from './pages/NotFound'

const contentPaths = [...services.map((s) => s.to), '/commercial-hvac', '/residential-hvac', '/service-area']

function setMeta(sel, create, attrs) {
  let el = document.head.querySelector(sel)
  if (!el) { el = document.createElement(create); document.head.appendChild(el) }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
}

function Page({ children }) {
  const ref = useRef(null)
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  useReveals(ref, [path])
  useEffect(() => {
    const seo = seoFor(path)
    document.title = seo.title
    setMeta('meta[name="description"]', 'meta', { name: 'description', content: seo.description })
    setMeta('link[rel="canonical"]', 'link', { rel: 'canonical', href: seo.canonical })
    setMeta('meta[property="og:title"]', 'meta', { property: 'og:title', content: seo.title })
    setMeta('meta[property="og:description"]', 'meta', { property: 'og:description', content: seo.description })
    setMeta('meta[property="og:url"]', 'meta', { property: 'og:url', content: seo.canonical })
    document.head.querySelectorAll('script[data-ld="page"]').forEach((n) => n.remove())
    seo.ld.forEach((o) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'; s.dataset.ld = 'page'; s.textContent = JSON.stringify(o)
      document.head.appendChild(s)
    })
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [path])
  return <main ref={ref} id="main" key={path}>{children}</main>
}

export function Shell() {
  return (
    <>
      <LiquidDefs />
      <Preloader />
      <Cursor />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Page>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          {contentPaths.map((p) => <Route key={p} path={p} element={<ContentPage path={p} />} />)}
          <Route path="/faq" element={<Faq />} />
          <Route path="/free-estimate" element={<FreeEstimate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Page>
      <Footer />
      <ContactDock />
      <EstimateDialog />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <TransitionProvider>
          <Shell />
        </TransitionProvider>
      </SmoothScroll>
    </BrowserRouter>
  )
}
