import { site } from '../data/site'
import Photo from '../components/Photo'
import ImageAccordion from '../components/ImageAccordion'
import { PageIntro, MetricStrip, SectionHead, Cta } from '../sections/Blocks'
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
        actions={<><Button to="/#schedule">Drop us a line!</Button><ArrowLink to="/services">Our services</ArrowLink></>}
        media={<Photo src="/images/owner.jpg" alt="Christopher, owner of Veterans HVAC/R, with his son in front of the company van" ratio="4 / 5" tilt priority className="photo--shadow" />}
      />

      <MetricStrip items={metrics} />

      <section className="dark principles">
        <div className="wrap">
          <SectionHead tone="dark" title="Built on discipline, integrity, and technical excellence." lead="The principles Veterans HVAC/R was founded on." />
          <ImageAccordion items={principles} className="acc--short" />
        </div>
      </section>

      <Cta title="Let’s talk about your HVAC needs." text={`Servicing ${site.area} — for both your business and home.`} />
    </>
  )
}
