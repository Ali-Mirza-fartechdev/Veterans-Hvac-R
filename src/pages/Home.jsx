import { site, services } from '../data/site'
import { process, whyUs, allFaqs } from '../data/content'
import Icon from '../components/Icon'
import { Button, ArrowLink } from '../components/UI'
import Hero3D from '../components/Hero3D'
import Marquee from '../components/Marquee'
import Photo from '../components/Photo'
import ImageAccordion from '../components/ImageAccordion'
import EstimateCard from '../components/EstimateCard'
import { IconRow } from '../components/ContactDock'
import { TiltCards, ParallaxBand } from '../components/Sections'
import { SectionHead, Steps, Faq } from '../sections/Blocks'

const chips = [
  { big: '20', text: 'years of HVAC expertise' },
  { big: 'USAF', text: 'nearly two decades of service' },
  { big: 'NE FL', text: 'quality, reliable service' },
]

const audiences = [
  { title: 'Commercial HVAC & Refrigeration', text: 'Rooftop units, walk-in coolers and freezers, commercial refrigeration and ventilation for businesses.', img: '/images/walk-in.jpg', alt: 'Commercial reach-in cooler', to: '/commercial-hvac', cta: 'Commercial services' },
  { title: 'Residential HVAC', text: 'Air conditioning, heating and ventilation installation, repair and maintenance for your home.', img: '/images/van-night.jpg', alt: 'Veterans HVAC/R owner and son beside the van', to: '/residential-hvac', cta: 'Residential services' },
]

export default function Home() {
  return (
    <>
      {/* HERO — owner photo in a 3D-parallax stage */}
      <section className="hero" data-hero>
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 className="h1 h1--xl" data-split="kinetic" data-hero-kin data-kin-hover data-delay="0.1">HVAC Services Tailored for Your Comfort</h1>
            <p className="hero__disc" data-reveal data-delay="0.55">
              {site.disciplines.map((d) => <span key={d}>{d}</span>)}
            </p>
            <p className="lead lead--light" data-reveal data-delay="0.65">{site.tagline} Servicing {site.area} for both your business and home.</p>
            <div className="hero__actions" data-reveal data-delay="0.75">
              <Button to="/#schedule" variant="light">Free Estimate</Button>
              <a className="phoneblock" href={`tel:${site.tel}`}>
                <Icon name="phone" size={15} />
                <span><b>{site.phone}</b><small>Main office</small></span>
              </a>
            </div>
          </div>
          <Hero3D photo="/images/owner.jpg" alt="Christopher, owner of Veterans HVAC/R, with his son in front of the company van" chips={chips} />
        </div>
      </section>

      <Marquee className="marquee--sand" items={['Engineered for Comfort.', 'Built by Veterans.', 'Air Conditioning', 'Heating', 'Refrigeration', 'Ventilation']} />

      {/* SERVICES — image accordion (each panel links to its own page) */}
      <section className="services" id="services">
        <div className="wrap">
          <SectionHead title="HVAC Installation Services by Veterans HVAC/R" lead="Commercial and residential installation, air conditioning, heating, refrigeration, ventilation, repair and maintenance — hover or tap a service to open it." />
          <ImageAccordion items={services.map((s) => ({ ...s, cta: 'View service' }))} />
          <div className="center" data-reveal><ArrowLink to="/services">See all services</ArrowLink></div>
        </div>
      </section>

      {/* WHY */}
      <section className="dark sec why">
        <div className="wrap">
          <SectionHead tone="dark" title="Why Northeast Florida chooses Veterans HVAC/R" lead="Veteran-owned, built on discipline, integrity and technical excellence." />
          <TiltCards items={whyUs} tone="dark" cols={4} numbered />
        </div>
      </section>

      {/* OWNER */}
      <section className="split split--stone" id="company">
        <div className="wrap split__grid split__grid--owner">
          <Photo src="/images/van-night.jpg" alt="Veterans HVAC/R owner and his son beside the company van" ratio="4 / 3" tilt className="photo--shadow" />
          <div className="split__copy">
            <p className="plain-label" data-reveal>Meet the Owner</p>
            <h2 className="h2" data-split="kinetic">HVAC Services by Veterans HVAC/R</h2>
            <p data-split="fade">My name is Christopher, and I bring 20 years of HVAC expertise along with nearly two decades of service in the Air Force. Veterans HVAC/R was built on the principles of discipline, integrity, and technical excellence. Since we launched our business five years ago, we have been dedicated to providing quality and reliable Northeast Florida HVAC services.</p>
            <div className="stats">
              <div className="stat"><b data-count="20" data-suffix=" yrs">20 yrs</b><span>HVAC expertise</span></div>
              <div className="stat"><b data-count="5" data-suffix=" yrs">5 yrs</b><span>In business</span></div>
            </div>
            <ArrowLink to="/about">More about us</ArrowLink>
          </div>
        </div>
      </section>

      <ParallaxBand img="/images/rooftop.jpg" alt="Technician servicing a rooftop HVAC unit" title="Rain or shine, the job gets done." text="Disciplined work, honest recommendations and follow-through on every call." />

      {/* COMMERCIAL / RESIDENTIAL — 2-panel accordion */}
      <section className="sec">
        <div className="wrap">
          <SectionHead title="For your business and your home" lead="One veteran-owned team for HVAC, refrigeration and ventilation." />
          <ImageAccordion items={audiences} className="acc--short acc--two" />
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec sec--stone">
        <div className="wrap">
          <SectionHead title="How it works" lead="Simple, clear and no-pressure." />
          <Steps items={process} />
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap faqwrap">
          <SectionHead title="Frequently asked questions" lead="Quick answers about working with Veterans HVAC/R." />
          <Faq items={allFaqs.slice(0, 6)} />
          <div className="center" data-reveal><ArrowLink to="/faq">All questions</ArrowLink></div>
        </div>
      </section>

      {/* FREE ESTIMATE */}
      <section className="inquiries" id="inquiries">
        <div className="wrap inquiries__grid">
          <div className="inquiries__copy">
            <h2 className="h2 h2--light" data-split="kinetic">Get your free estimate</h2>
            <p className="lead lead--light" data-reveal>Contact Veterans HVAC for all your HVAC needs for both your business and home. Tell us about your project — we’ll review your request and contact you.</p>
            <p className="inquiries__cap" data-reveal>Prefer to reach us directly?</p>
            <IconRow />
          </div>
          <EstimateCard />
        </div>
      </section>
    </>
  )
}
