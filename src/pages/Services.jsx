import { services } from '../data/site'
import Photo from '../components/Photo'
import Marquee from '../components/Marquee'
import ImageAccordion from '../components/ImageAccordion'
import { PageIntro, SectionHead, Cta } from '../sections/Blocks'
import { Button, ArrowLink } from '../components/UI'

export default function Services() {
  return (
    <>
      <PageIntro
        crumb="Services"
        title="HVAC Installation Services by Veterans HVAC/R"
        lead="Air Conditioning, Heating, Refrigeration and Ventilation — installed, repaired and maintained for commercial and residential customers across Northeast Florida."
        actions={<><Button to="/#schedule">Drop us a line!</Button><ArrowLink to="/contact">Contact us</ArrowLink></>}
        media={<Photo src="/images/van-day.jpg" alt="Veterans HVAC/R service van outside a commercial building" ratio="16 / 10" tilt priority className="photo--shadow" />}
      />

      <Marquee className="marquee--sand" items={services.map((s) => s.title)} />

      <section className="services services--page">
        <div className="wrap">
          <SectionHead title="What we install, repair and maintain." lead="Hover or tap a service to open it." />
          <ImageAccordion items={services.map((s) => ({ ...s, to: '/contact', cta: 'Request service' }))} />
        </div>
      </section>

      <Cta />
    </>
  )
}
