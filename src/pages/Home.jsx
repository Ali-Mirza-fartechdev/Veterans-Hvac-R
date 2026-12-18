import { site, services } from '../data/site'
import Icon from '../components/Icon'
import { Button, ArrowLink } from '../components/UI'
import Hero3D from '../components/Hero3D'
import Marquee from '../components/Marquee'
import Photo from '../components/Photo'
import ImageAccordion from '../components/ImageAccordion'
import InquiryForm from '../components/InquiryForm'
import { SectionHead } from '../sections/Blocks'

const chips = [
  { big: '20', text: 'years of HVAC expertise' },
  { big: 'USAF', text: 'nearly two decades of service' },
  { big: 'NE FL', text: 'quality, reliable service' },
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
              <Button to="/#schedule" variant="light">Drop us a line!</Button>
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

      {/* SERVICES — image accordion */}
      <section className="services" id="services">
        <div className="wrap">
          <SectionHead title="HVAC Installation Services by Veterans HVAC/R" lead="Commercial and residential installation, refrigeration, ventilation, repair and maintenance — hover or tap a service to open it." />
          <ImageAccordion items={services.map((s) => ({ ...s, to: '/services', cta: 'All services' }))} />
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

      {/* LOGO + INSTAGRAM */}
      <section className="brandband">
        <div className="wrap brandband__in">
          <Photo src="/images/logo-full.png" alt="Veterans HVAC/R — Air Conditioning, Heating, Refrigeration, Ventilation" className="photo--logo" parallax={0} tilt />
          <a className="ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Veterans HVAC/R on Instagram" data-cursor="Follow" data-reveal>
            <Icon name="instagram" size={22} />
          </a>
        </div>
      </section>

      {/* INQUIRIES */}
      <section className="inquiries" id="inquiries">
        <div className="wrap inquiries__in">
          <h2 className="h2 h2--light" data-split="kinetic">Inquiries</h2>
          <i className="inquiries__rule" data-line />
          <InquiryForm />
        </div>
      </section>
    </>
  )
}
