import { site } from '../data/site'
import { process, whyUs } from '../data/content'
import Photo from '../components/Photo'
import Marquee from '../components/Marquee'
import ImageAccordion from '../components/ImageAccordion'
import { TiltCards, ParallaxBand } from '../components/Sections'
import { PageIntro, MetricStrip, SectionHead, Steps, Cta } from '../sections/Blocks'
import { Button, ArrowLink } from '../components/UI'

const principles = [
  { title: 'Discipline', text: 'Show up prepared, follow the process, and finish the job the way it was planned.', img: '/images/rooftop.jpg', alt: 'Technician working on a rooftop unit' },
  { title: 'Integrity', text: 'Straight answers and honest recommendations — on every job, big or small.', img: '/images/van-day.jpg', alt: 'Veterans HVAC/R van parked at a commercial building' },
  { title: 'Technical Excellence', text: 'Twenty years of HVAC expertise behind every installation, repair and maintenance visit.', img: '/images/install.jpg', alt: 'Commercial HVAC condensing units installed on a steel stand' },
]

const metrics = [
  { value: '20', count: { n: 20 }, title: 'Years of HVAC expertise', text: 'Hands-on experience across residential and commercial systems.' },
  { value: 'Air Force', title: 'Nearly two decades of service', text: 'Military discipline carried into every job site.' },
  { value: '5', count: { n: 5 }, title: 'Years in business', text: 'Providing quality and reliable Northeast Florida HVAC services.' },
]

export default function About() {
  return (
    <>
      <PageIntro
        crumb="About Us"
        eyebrow="Meet the Owner"
        title="HVAC Services by Veterans HVAC/R"
        lead="My name is Christopher, and I bring 20 years of HVAC expertise along with nearly two decades of service in the Air Force. Veterans HVAC/R was built on the principles of discipline, integrity, and technical excellence. Since we launched our business five years ago, we have been dedicated to providing quality and reliable Northeast Florida HVAC services."
        actions={<><Button to="/#schedule">Free Estimate</Button><ArrowLink to="/services">Our services</ArrowLink></>}
        media={<Photo src="/images/owner.jpg" alt="Christopher, owner of Veterans HVAC/R, with his son in front of the company van" ratio="4 / 5" tilt priority className="photo--shadow" />}
      />

      <MetricStrip items={metrics} />
      <Marquee className="marquee--sand" items={['Discipline', 'Integrity', 'Technical Excellence', 'Veteran-Owned', 'Green Cove Springs, FL']} />

      <section className="split">
        <div className="wrap split__grid split__grid--flip">
          <Photo src="/images/van-night.jpg" alt="Christopher and his son beside the Veterans HVAC/R van" ratio="4 / 3" tilt className="photo--shadow" />
          <div className="split__copy">
            <h2 className="h2" data-split="kinetic">From the Air Force to your HVAC system</h2>
            <p data-split="fade">Nearly two decades in the Air Force taught the habits that matter on a job site: preparation, accountability and finishing what you start. Combined with 20 years of hands-on HVAC experience, they are the foundation of Veterans HVAC/R.</p>
            <p data-split="fade">Based in Green Cove Springs, we install, repair and maintain air conditioning, heating, refrigeration and ventilation equipment for homes and businesses across Northeast Florida — from rooftop units and walk-in coolers to residential comfort systems.</p>
            <ArrowLink to="/services">Explore our services</ArrowLink>
          </div>
        </div>
      </section>

      <section className="dark principles">
        <div className="wrap">
          <SectionHead tone="dark" title="Built on discipline, integrity, and technical excellence." lead="The principles Veterans HVAC/R was founded on." />
          <ImageAccordion items={principles} className="acc--short" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title="What you can expect from us" lead="Four commitments behind every job." />
          <TiltCards items={whyUs} cols={4} numbered />
        </div>
      </section>

      <ParallaxBand img="/images/van-day.jpg" alt="Veterans HVAC/R service van outside a commercial building" title="Quality, reliable Northeast Florida HVAC service." text="For both your business and your home." />

      <section className="sec sec--stone">
        <div className="wrap">
          <SectionHead title="How we work with you" lead="Simple, clear and no-pressure." />
          <Steps items={process} />
        </div>
      </section>

      <Cta title="Let’s talk about your HVAC needs." text={`Servicing ${site.area} — for both your business and home.`} />
    </>
  )
}
