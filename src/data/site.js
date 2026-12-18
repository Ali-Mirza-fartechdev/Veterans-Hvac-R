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
  area: 'Northeast Florida',
  // Set your Instagram profile URL here
  instagram: 'https://www.instagram.com/',
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive form
  // submissions by email without opening the visitor's mail app. Empty = mailto fallback.
  formEndpoint: '',
  mapEmbed: 'https://www.google.com/maps?q=Green+Cove+Springs,+FL&z=12&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Green+Cove+Springs,+FL',
}

export const mainNav = [
  { label: 'Home', to: '/', match: ['/'] },
  { label: 'About Us', to: '/about', match: ['/about'] },
  { label: 'Services', to: '/services', match: ['/services'] },
  { label: 'Contact Us', to: '/contact', match: ['/contact'] },
]

export const services = [
  { title: 'Commercial/Residential HVAC Installations', img: '/images/install.jpg', alt: 'Commercial condensing units installed on a steel stand beside a building', text: 'New systems and full replacements, installed for homes and businesses across Northeast Florida.' },
  { title: 'Commercial Refrigeration Systems', img: '/images/refrigeration.jpg', alt: 'Evaporator unit mounted inside a commercial walk-in cooler', text: 'Refrigeration equipment installed and serviced to keep your business running and your product cold.' },
  { title: 'Ventilation Systems', img: '/images/ventilation.jpg', alt: 'Ventilation unit installed outside a building', text: 'Ventilation equipment set up for proper airflow in commercial and residential spaces.' },
  { title: 'Rooftop Units', img: '/images/rooftop.jpg', alt: 'Technician servicing a rooftop HVAC unit under an umbrella', text: 'Rooftop package units installed, serviced and maintained — rain or shine.' },
  { title: 'Walk-in/Reach in Coolers & Freezers', img: '/images/walk-in.jpg', alt: 'Stainless steel reach-in cooler with open door', text: 'Walk-in and reach-in cooler and freezer installation, repair and service.' },
  { title: 'Emergency Repairs And Preventative Maintenance', img: '/images/van-day.jpg', alt: 'Veterans HVAC/R service van parked outside a commercial building', text: 'Fast response when a system goes down, plus preventative maintenance that helps keep it from happening.' },
]

export const footerCols = [
  { title: 'Pages', links: [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Contact Us', '/contact']] },
  { title: 'Services', links: services.map((s) => [s.title, '/services']) },
]
