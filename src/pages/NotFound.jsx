import { Button } from '../components/UI'

export default function NotFound() {
  return (
    <section className="nf">
      <img className="nf__mark" src="/images/mark.png" alt="" aria-hidden="true" data-parallax="0.1" />
      <div className="wrap nf__in">
        <p className="mono" data-reveal>Error 404</p>
        <h1 className="h1 h1--xl h2--light" data-split="kinetic" data-hero-kin>We can’t find that page.</h1>
        <p className="lead lead--light" data-split="fade">The page you’re looking for has moved or never existed. Let’s get you back on track.</p>
        <div data-reveal data-delay="0.2"><Button to="/" variant="light">Return home</Button></div>
      </div>
    </section>
  )
}
