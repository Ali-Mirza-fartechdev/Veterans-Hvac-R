import { site } from '../data/site'
import { process } from '../data/content'
import Photo from '../components/Photo'
import EstimateCard from '../components/EstimateCard'
import { IconRow } from '../components/ContactDock'
import { SectionHead, Steps, Cta } from '../sections/Blocks'
import { TLink } from '../components/UI'

export default function FreeEstimate() {
  return (
    <>
      <section className="hero hero--page hero--est" data-hero>
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <nav className="crumbs crumbs--light" aria-label="Breadcrumb"><TLink to="/">Home</TLink><i>/</i><span aria-current="page">Free Estimate</span></nav>
            <h1 className="h1" data-split="kinetic" data-hero-kin data-kin-hover data-delay="0.1">Request your free HVAC &amp; refrigeration estimate</h1>
            <p className="lead lead--light" data-reveal data-delay="0.5">Tell us about your project and Veterans HVAC/R will review your request and contact you. Homes and businesses across {site.area}.</p>
            <IconRow />
          </div>
          <EstimateCard className="ecard--hero" />
        </div>
      </section>
      <section className="sec sec--stone">
        <div className="wrap">
          <SectionHead title="What happens next" lead="From your request to a clear recommendation." />
          <Steps items={process} />
        </div>
      </section>
      <Cta />
    </>
  )
}
