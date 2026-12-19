export const site = {
  name: 'Veterans HVAC/R',
  tagline: 'Engineered for Comfort. Built by Veterans.',
  disciplines: ['Air Conditioning', 'Heating', 'Refrigeration', 'Ventilation'],
  url: 'https://veteranshvacr.com',
  email: 'veteranshvacr@gmail.com',
  phone: '904-651-4978', // Main Office
  tel: '+19046514978',
  phone2: '802-760-0783', // Off-Site
  tel2: '+18027600783',
  location: 'Green Cove Springs, FL, USA',
  city: 'Green Cove Springs',
  area: 'Northeast Florida',
  hoursLabel: 'VETERAN-OWNED BUSINESS',
  areaLine: 'SERVICING NORTHEAST FLORIDA',
  // Set your Instagram profile URL here
  instagram: 'https://www.instagram.com/',
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive estimate
  // requests by email without opening the visitor's mail app. Empty = mailto fallback.
  formEndpoint: '',
  mapEmbed: 'https://www.google.com/maps?q=Green+Cove+Springs,+FL&z=12&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Green+Cove+Springs,+FL',
}

// Eight service pages — each one has its own URL, title, description and content (see content.js)
export const services = [
  { no: '01', to: '/services/hvac-installation', title: 'Commercial/Residential HVAC Installations', short: 'HVAC Installation', blurb: 'New systems and full replacements, done right', img: '/images/install.jpg', alt: 'Commercial condensing units installed on a steel stand beside a building', text: 'New systems and full replacements, installed for homes and businesses across Northeast Florida.' },
  { no: '02', to: '/services/air-conditioning', title: 'Air Conditioning Service', short: 'Air Conditioning', blurb: 'Cooling that keeps up with Florida summers', img: '/images/ventilation.jpg', alt: 'Outdoor air conditioning condenser unit beside a building', text: 'Air conditioning installation, repair and service built for Northeast Florida heat and humidity.' },
  { no: '03', to: '/services/heating', title: 'Heating Service', short: 'Heating', blurb: 'Reliable warmth for cooler Florida nights', img: '/images/rooftop.jpg', alt: 'Technician servicing a rooftop heating and cooling unit', text: 'Heating system installation, repair and maintenance for homes and commercial buildings.' },
  { no: '04', to: '/services/commercial-refrigeration', title: 'Commercial Refrigeration Systems', short: 'Commercial Refrigeration', blurb: 'Keep product cold and your business running', img: '/images/refrigeration.jpg', alt: 'Evaporator unit mounted inside a commercial walk-in cooler', text: 'Refrigeration equipment installed and serviced to keep your business running and your product cold.' },
  { no: '05', to: '/services/walk-in-reach-in-coolers-freezers', title: 'Walk-in/Reach in Coolers & Freezers', short: 'Coolers & Freezers', blurb: 'Walk-in and reach-in installation and repair', img: '/images/walk-in.jpg', alt: 'Stainless steel reach-in cooler with open door', text: 'Walk-in and reach-in cooler and freezer installation, repair and service.' },
  { no: '06', to: '/services/rooftop-units', title: 'Rooftop Units', short: 'Rooftop Units', blurb: 'Rooftop package units, installed and serviced', img: '/images/rooftop.jpg', alt: 'Technician servicing a rooftop HVAC unit under an umbrella', text: 'Rooftop package units installed, serviced and maintained — rain or shine.' },
  { no: '07', to: '/services/ventilation-systems', title: 'Ventilation Systems', short: 'Ventilation', blurb: 'Proper airflow for homes and businesses', img: '/images/ventilation.jpg', alt: 'Ventilation unit installed outside a building', text: 'Ventilation equipment set up for proper airflow in commercial and residential spaces.' },
  { no: '08', to: '/services/emergency-repairs-preventative-maintenance', title: 'Emergency Repairs And Preventative Maintenance', short: 'Repairs & Maintenance', blurb: 'Fast repairs, fewer breakdowns', img: '/images/van-day.jpg', alt: 'Veterans HVAC/R service van parked outside a commercial building', text: 'Fast response when a system goes down, plus preventative maintenance that helps keep it from happening.' },
]

export const serviceTos = services.map((s) => s.to)

export const mainNav = [
  { label: 'About Us', to: '/about', match: ['/about'] },
  { label: 'Services', to: '/services', children: true, match: ['/services', ...serviceTos] },
  { label: 'Commercial', to: '/commercial-hvac', match: ['/commercial-hvac'] },
  { label: 'Residential', to: '/residential-hvac', match: ['/residential-hvac'] },
  { label: 'Service Area', to: '/service-area', match: ['/service-area'] },
  { label: 'Contact Us', to: '/contact', match: ['/contact', '/free-estimate'] },
]

export const mobileNav = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['Commercial HVAC', '/commercial-hvac'],
  ['Residential HVAC', '/residential-hvac'],
  ['Service Area', '/service-area'],
  ['FAQ', '/faq'],
  ['Contact Us', '/contact'],
]

export const footerCols = [
  { title: 'Services', links: services.map((s) => [s.short, s.to]) },
  { title: 'Company', links: [['Home', '/'], ['About Us', '/about'], ['Commercial HVAC', '/commercial-hvac'], ['Residential HVAC', '/residential-hvac'], ['Service Area', '/service-area'], ['FAQ', '/faq'], ['Free Estimate', '/free-estimate'], ['Contact Us', '/contact']] },
]
