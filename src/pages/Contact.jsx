import { site } from '../data/site'
import Icon from '../components/Icon'
import Photo from '../components/Photo'
import EstimateCard from '../components/EstimateCard'
import { IconRow } from '../components/ContactDock'
import { PageIntro } from '../sections/Blocks'
import { Button } from '../components/UI'

export default function Contact() {
  return (
    <>
      <PageIntro
        crumb="Contact Us"
        eyebrow="Servicing Northeast Florida!"
        title="Contact Veterans HVAC for Your HVAC Services"
        lead="Contact Veterans HVAC for all your HVAC needs for both your business and home!"
        actions={<Button to="/#schedule">Free Estimate</Button>}
        media={<Photo src="/images/van-night.jpg" alt="Veterans HVAC/R owner and his son beside the company van" ratio="4 / 3" tilt priority className="photo--shadow" />}
      >
        <div className="cinfo" data-stagger="0.1">
          <div className="cinfo__card"><h2>Veterans HVAC/R</h2><p><Icon name="pin" size={15} /> {site.location}</p></div>
          <a className="cinfo__card" href={`mailto:${site.email}`}><Icon name="mail" size={18} /><span><small>Email</small><b>{site.email}</b></span></a>
          <a className="cinfo__card" href={`tel:${site.tel}`}><Icon name="phone" size={18} /><span><small>Main Office</small><b>{site.phone}</b></span></a>
          <a className="cinfo__card" href={`tel:${site.tel2}`}><Icon name="phone" size={18} /><span><small>Off Site</small><b>{site.phone2}</b></span></a>
        </div>
        <IconRow />
      </PageIntro>

      <section className="mapsec" data-reveal>
        <iframe title="Map of Green Cove Springs, Florida" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <a className="mapsec__dir btn btn--dark" href={site.directions} target="_blank" rel="noopener noreferrer"><span className="btn__fill" /><Icon name="arrow" size={14} /><span className="btn__roll"><span>Get directions</span><span aria-hidden="true">Get directions</span></span></a>
      </section>

      <section className="inquiries" id="inquiries">
        <div className="wrap inquiries__grid">
          <div className="inquiries__copy">
            <h2 className="h2 h2--light" data-split="kinetic">Get your free estimate</h2>
            <p className="lead lead--light" data-reveal>Tell us what you need and we’ll review your request and contact you. Prefer to talk? Call {site.phone}.</p>
          </div>
          <EstimateCard />
        </div>
      </section>
    </>
  )
}
