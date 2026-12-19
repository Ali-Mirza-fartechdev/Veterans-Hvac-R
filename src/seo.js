import { site, services } from './data/site'
import { servicePages, infoPages, allFaqs } from './data/content'

const ORIGIN = site.url

const staticSeo = {
  '/': {
    title: 'Veterans HVAC/R | HVAC & Refrigeration in Green Cove Springs, FL & Northeast Florida',
    description: 'Veteran-owned HVAC/R in Green Cove Springs, FL. Air conditioning, heating, refrigeration and ventilation for homes and businesses across Northeast Florida. 20 years of expertise. Free estimate.',
  },
  '/about': {
    title: 'About Veterans HVAC/R | Veteran-Owned HVAC Company in Green Cove Springs, FL',
    description: 'Meet Christopher, owner of Veterans HVAC/R — 20 years of HVAC expertise and nearly two decades in the Air Force. Discipline, integrity and technical excellence for Northeast Florida.',
  },
  '/services': {
    title: 'HVAC, Refrigeration & Ventilation Services | Veterans HVAC/R, Northeast Florida',
    description: 'Commercial and residential HVAC installation, air conditioning, heating, commercial refrigeration, walk-in coolers and freezers, rooftop units, ventilation, emergency repairs and maintenance.',
  },
  '/faq': {
    title: 'HVAC & Refrigeration FAQ | Veterans HVAC/R, Green Cove Springs FL',
    description: 'Answers to common questions about Veterans HVAC/R: service area, commercial and residential work, emergency repairs, estimates and more.',
  },
  '/free-estimate': {
    title: 'Free HVAC & Refrigeration Estimate | Veterans HVAC/R, Green Cove Springs FL',
    description: 'Request a free HVAC or refrigeration estimate from Veterans HVAC/R. Tell us about your project and we will review your request and contact you.',
  },
  '/contact': {
    title: 'Contact Veterans HVAC/R | Green Cove Springs, FL | 904-651-4978',
    description: 'Contact Veterans HVAC/R in Green Cove Springs, FL. Main office 904-651-4978, off-site 802-760-0783, veteranshvacr@gmail.com. Servicing Northeast Florida.',
  },
}

export const routes = ['/', '/about', '/services', ...services.map((s) => s.to), '/commercial-hvac', '/residential-hvac', '/service-area', '/faq', '/free-estimate', '/contact']

const names = { '/': 'Home', '/about': 'About Us', '/services': 'Services', '/faq': 'FAQ', '/free-estimate': 'Free Estimate', '/contact': 'Contact Us', '/commercial-hvac': 'Commercial HVAC', '/residential-hvac': 'Residential HVAC', '/service-area': 'Service Area' }
services.forEach((s) => (names[s.to] = s.short))

export function seoFor(path) {
  const clean = path.length > 1 ? path.replace(/\/$/, '') : path
  const page = servicePages[clean] || infoPages[clean]
  const base = page ? { title: page.metaTitle, description: page.metaDesc } : staticSeo[clean]
  if (!base) return { title: 'Page not found | Veterans HVAC/R', description: 'The page you are looking for could not be found.', canonical: ORIGIN + clean, noindex: true, ld: [] }
  const url = ORIGIN + (clean === '/' ? '/' : clean)
  const ld = []
  if (clean !== '/') {
    const crumbs = [['Home', '/']]
    if (servicePages[clean]) crumbs.push(['Services', '/services'])
    crumbs.push([names[clean] || base.title, clean])
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: ORIGIN + (p === '/' ? '/' : p) })) })
  }
  if (servicePages[clean]) {
    ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: page.h1, description: page.metaDesc, url, provider: { '@type': 'HVACBusiness', name: site.name, url: ORIGIN, telephone: site.tel }, areaServed: { '@type': 'AdministrativeArea', name: 'Northeast Florida' }, serviceType: names[clean] })
  }
  const faqs = page ? page.faqs : clean === '/faq' ? allFaqs : null
  if (faqs && faqs.length) {
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  }
  return { ...base, canonical: url, ld }
}
