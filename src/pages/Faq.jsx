import { allFaqs } from '../data/content'
import { site } from '../data/site'
import Photo from '../components/Photo'
import { PageIntro, Faq as FaqList, Cta } from '../sections/Blocks'
import { Button, ArrowLink } from '../components/UI'

export default function FaqPage() {
  return (
    <>
      <PageIntro
        crumb="FAQ"
        eyebrow="Questions & answers"
        title="HVAC & Refrigeration FAQ"
        lead={`Everything people ask us about working with Veterans HVAC/R in ${site.city} and across ${site.area}. Don’t see your question? Call ${site.phone}.`}
        actions={<><Button to="/#schedule">Free Estimate</Button><ArrowLink to="/contact">Contact us</ArrowLink></>}
        media={<Photo src="/images/van-night.jpg" alt="Veterans HVAC/R van" ratio="4 / 3" tilt priority className="photo--shadow" />}
      />
      <section className="sec">
        <div className="wrap faqwrap"><FaqList items={allFaqs} /></div>
      </section>
      <Cta />
    </>
  )
}
