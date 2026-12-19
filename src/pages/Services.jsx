import { services } from '../data/site'
import { process } from '../data/content'
import Photo from '../components/Photo'
import Marquee from '../components/Marquee'
import ImageAccordion from '../components/ImageAccordion'
import { PageIntro, SectionHead, Steps, Cta } from '../sections/Blocks'
import { Button, ArrowLink, TLink } from '../components/UI'

export default function Services() {
  return (
    <>
      <PageIntro
        crumb="Services"
        title="HVAC Installation Services by Veterans HVAC/R"
        lead="Air Conditioning, Heating, Refrigeration and Ventilation — installed, repaired and maintained for commercial and residential customers across Northeast Florida."
        actions={<><Button to="/#schedule">Free Estimate</Button><ArrowLink to="/contact">Contact us</ArrowLink></>}
        media={<Photo src="/images/van-day.jpg" alt="Veterans HVAC/R service van outside a commercial building" ratio="16 / 10" tilt priority className="photo--shadow" />}
      />

      <Marquee className="marquee--sand" items={services.map((s) => s.title)} />

      <section className="services services--page">
        <div className="wrap">
          <SectionHead title="What we install, repair and maintain." lead="Hover or tap a service to open it, then visit its page for the details." />
          <ImageAccordion items={services.map((s) => ({ ...s, cta: 'View service' }))} />
        </div>
      </section>

      <section className="sec sec--stone">
        <div className="wrap">
          <SectionHead title="Every service, in detail" lead="Each service has its own page with what is included, when to call and answers to common questions." />
          <div className="svcgrid" data-stagger="0.08">
            {services.map((s) => (
              <TLink to={s.to} className="svccard" key={s.to}>
                <Photo src={s.img} alt={s.alt} ratio="16 / 10" reveal={false} parallax={0.05} />
                <span className="svccard__no">{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="svccard__go">View service →</span>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title="How it works" lead="Simple, clear and no-pressure." />
          <Steps items={process} />
        </div>
      </section>

      <Cta />
    </>
  )
}
