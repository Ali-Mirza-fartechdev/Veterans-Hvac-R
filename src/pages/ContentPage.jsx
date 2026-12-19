import { TLink, Button, ArrowLink } from '../components/UI'
import Icon from '../components/Icon'
import Hero3D from '../components/Hero3D'
import Marquee from '../components/Marquee'
import Photo from '../components/Photo'
import ImageAccordion from '../components/ImageAccordion'
import EstimateCard from '../components/EstimateCard'
import { TiltCards, ParallaxBand, CheckList } from '../components/Sections'
import { SectionHead, Steps, Faq, Cta } from '../sections/Blocks'
import { servicePages, infoPages, process, whyUs } from '../data/content'
import { services, site } from '../data/site'

const SHORT = { '/commercial-hvac': 'Commercial HVAC & Refrigeration', '/residential-hvac': 'Residential HVAC', '/service-area': 'Our Service Area' }
const byPath = { ...servicePages, ...infoPages }

function relatedItems(paths) {
  return paths.map((p) => {
    const sv = services.find((s) => s.to === p)
    if (sv) return { title: sv.title, text: sv.blurb, img: sv.img, alt: sv.alt, to: sv.to, cta: 'Learn more' }
    const pg = byPath[p]
    if (pg) return { title: SHORT[p] || pg.kicker, text: pg.kicker, img: pg.img, alt: pg.alt, to: p, cta: 'Learn more' }
    return { title: 'Contact Us', text: `Call ${site.phone} or request a free estimate.`, img: '/images/van-night.jpg', alt: 'Veterans HVAC/R van', to: '/contact', cta: 'Contact us' }
  })
}

/** Shared template for every service + landing page */
export default function ContentPage({ path }) {
  const d = byPath[path]
  if (!d) return null
  const isService = !!servicePages[path]
  const svc = services.find((s) => s.to === path)
  return (
    <>
      <section className="hero hero--page" data-hero>
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <nav className="crumbs crumbs--light" aria-label="Breadcrumb" data-reveal>
              <TLink to="/">Home</TLink><i>/</i>
              {isService && <><TLink to="/services">Services</TLink><i>/</i></>}
              <span aria-current="page">{svc ? svc.short : d.kicker}</span>
            </nav>
            <p className="plain-label plain-label--light" data-reveal data-delay="0.05">{d.kicker}</p>
            <h1 className="h1" data-split="kinetic" data-hero-kin data-kin-hover data-delay="0.1">{d.h1}</h1>
            <p className="lead lead--light" data-reveal data-delay="0.55">{d.lead}</p>
            <div className="hero__actions" data-reveal data-delay="0.7">
              <Button to="/#schedule" variant="light">Free Estimate</Button>
              <a className="phoneblock" href={`tel:${site.tel}`}><Icon name="phone" size={15} /><span><b>{site.phone}</b><small>Main office</small></span></a>
            </div>
          </div>
          <Hero3D photo={d.img} alt={d.alt} chips={d.chips} />
        </div>
      </section>

      <Marquee className="marquee--sand" items={[...site.disciplines, 'Veteran-Owned', 'Northeast Florida']} />

      {d.sections.map((s, i) => (
        <section className={`split ${i % 2 ? 'split--stone' : ''}`} key={s.h2}>
          <div className={`wrap split__grid ${s.flip ? 'split__grid--flip' : ''}`}>
            <Photo src={s.img} alt={s.imgAlt} ratio="4 / 3" tilt className="photo--shadow" />
            <div className="split__copy">
              <h2 className="h2" data-split="kinetic">{s.h2}</h2>
              {s.p.map((t, j) => <p key={j} data-split="fade">{t}</p>)}
              {i === 0 && <ArrowLink to="/free-estimate">Request a free estimate</ArrowLink>}
            </div>
          </div>
        </section>
      ))}

      <section className="sec sec--paper">
        <div className="wrap">
          <SectionHead title={d.cards.h2} />
          <TiltCards items={d.cards.items} numbered />
        </div>
      </section>

      <ParallaxBand img="/images/van-night.jpg" alt="Veterans HVAC/R owner and son beside the company van" title="Engineered for Comfort. Built by Veterans." text={`Servicing ${site.area} for both your business and home.`} />

      <section className="sec">
        <div className="wrap twocol">
          <div>
            <h2 className="h2" data-split="kinetic">{d.signs.h2}</h2>
            <CheckList items={d.signs.items} />
          </div>
          <EstimateCard />
        </div>
      </section>

      <section className="sec sec--stone">
        <div className="wrap">
          <SectionHead title="How working with us goes" lead="Simple, clear and no-pressure from first call to final walk-through." />
          <Steps items={process} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap faqwrap">
          <SectionHead title="Frequently asked questions" lead={`About ${svc ? svc.short.toLowerCase() : d.kicker.toLowerCase()} with Veterans HVAC/R.`} />
          <Faq items={d.faqs} />
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap">
          <SectionHead tone="dark" title="Related services" lead="Hover or tap to explore." />
          <ImageAccordion items={relatedItems(d.related)} className="acc--short" />
        </div>
      </section>

      <Cta title={isService ? `Ready for ${svc ? svc.short.toLowerCase() : 'service'}?` : 'Ready to get started?'} text={`Free estimates for homes and businesses across ${site.area}.`} />
    </>
  )
}
