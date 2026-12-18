import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/motion'
import SmoothScroll from './lib/SmoothScroll'
import { TransitionProvider } from './lib/Transition'
import { useReveals } from './lib/useReveals'
import Header from './components/Header'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import ScheduleDialog from './components/ScheduleDialog'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import { LiquidDefs } from './components/Photo'
import NotFound from './pages/NotFound'

const TITLES = {
  '/': 'Veterans HVAC/R — HVAC Services Tailored for Your Comfort | Northeast Florida',
  '/about': 'About Us — Veterans HVAC/R',
  '/services': 'HVAC Installation Services — Veterans HVAC/R',
  '/contact': 'Contact Us — Veterans HVAC/R, Green Cove Springs FL',
}

function Page({ children }) {
  const ref = useRef(null)
  const { pathname } = useLocation()
  useReveals(ref, [pathname])
  useEffect(() => {
    document.title = TITLES[pathname] || 'Page not found — Veterans HVAC/R'
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [pathname])
  return <main ref={ref} id="main" key={pathname}>{children}</main>
}

function Shell() {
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
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Page>
      <Footer />
      <ScheduleDialog />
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
