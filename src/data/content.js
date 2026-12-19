// Page content — every route has unique, keyword-aware copy. Edit freely.
import { site } from './site'

export const process = [
  { kicker: 'Step 1', title: 'Request a free estimate', text: 'Tell us what you need through the Free Estimate form or give us a call. It takes about a minute.' },
  { kicker: 'Step 2', title: 'We look at the job', text: 'We learn how your home or business is used and what the equipment is being asked to do.' },
  { kicker: 'Step 3', title: 'Clear recommendation', text: 'You get straight answers and an honest recommendation — no pressure, no jargon.' },
  { kicker: 'Step 4', title: 'Done right, then followed up', text: 'Careful, disciplined work and a final check before we call the job complete.' },
]

export const whyUs = [
  { title: 'Discipline', text: 'We plan the work, follow the process and finish the job the way it was planned.' },
  { title: 'Integrity', text: 'Honest recommendations and straight answers on every job, big or small.' },
  { title: 'Technical excellence', text: '20 years of HVAC expertise behind every installation, repair and maintenance visit.' },
  { title: 'Veteran-owned, locally based', text: `Owned by an Air Force veteran and based in ${site.city}, serving ${site.area}.` },
]

const FAQ_AREA = { q: 'What areas does Veterans HVAC/R serve?', a: `Veterans HVAC/R is based in ${site.city}, FL and services ${site.area}. Call ${site.phone} or request a free estimate to confirm service at your address.` }
const FAQ_BOTH = { q: 'Do you work on both commercial and residential properties?', a: 'Yes. We install and service HVAC and refrigeration equipment for both businesses and homes.' }
const FAQ_EST = { q: 'How do I get a free estimate?', a: `Use the Free Estimate button on any page, or call the main office at ${site.phone}. Tell us what you need and we will review your request and contact you.` }

/** Service pages */
export const servicePages = {
  '/services/hvac-installation': {
    metaTitle: 'HVAC Installation in Green Cove Springs, FL | Veterans HVAC/R',
    metaDesc: 'Commercial and residential HVAC installation in Green Cove Springs and Northeast Florida. Properly sized, carefully installed air conditioning and heating systems from a veteran-owned team. Free estimate.',
    h1: 'Commercial & Residential HVAC Installation in Northeast Florida',
    kicker: 'HVAC installation',
    lead: 'A new HVAC system is a long-term investment, and how it is installed matters as much as what is installed. Veterans HVAC/R handles commercial and residential HVAC installations across Green Cove Springs and Northeast Florida with discipline and 20 years of hands-on expertise.',
    img: '/images/install.jpg', alt: 'Commercial HVAC condensing units installed on a steel stand beside a building',
    chips: [{ big: '20', text: 'years of HVAC expertise' }, { big: 'Both', text: 'commercial & residential' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Why professional HVAC installation matters in Florida', p: ['Northeast Florida’s long, hot, humid summers push cooling equipment harder than almost anywhere in the country. A system that is the wrong size, poorly matched or carelessly installed will short-cycle, struggle with humidity, run up energy bills and wear out early.', 'Our installations start with the building, not the box: how the space is used, how it is laid out and what the equipment will actually be asked to do. Then we install with the same attention to detail we carried from the Air Force — correct clearances, secure mounting, clean connections and a full start-up check before we call a job done.'], img: '/images/van-day.jpg', imgAlt: 'Veterans HVAC/R service van outside a commercial building' },
      { h2: 'Residential and commercial systems from one accountable team', p: ['Whether you are replacing an aging air conditioner at home, outfitting a new space or upgrading the equipment that keeps your business comfortable, you deal directly with the owner’s team from the first call to the final walk-through.', 'We install air conditioning and heating systems for homes and businesses, including package and rooftop units, and we can pair an installation with ventilation or refrigeration work when your project needs it.'], img: '/images/rooftop.jpg', imgAlt: 'Technician working on a rooftop HVAC unit', flip: true },
    ],
    cards: { h2: 'What a Veterans HVAC/R installation includes', items: [
      ['System assessment', 'We look at the space, the use and the existing equipment before recommending anything.'],
      ['Right-sized equipment', 'Equipment matched to the job so it cools and heats efficiently without short-cycling.'],
      ['Careful installation', 'Secure mounting, tidy connections and respect for your property.'],
      ['Airflow & duct connections', 'Proper connections so conditioned air gets where it needs to go.'],
      ['Start-up & testing', 'We test operation and performance before we leave.'],
      ['Walk-through', 'We show you how the system works and answer your questions.'],
    ] },
    signs: { h2: 'Signs it may be time for a new HVAC system', items: ['Repair bills keep climbing on an older system', 'Rooms that never get comfortable, or humidity that lingers indoors', 'Energy bills rising without a change in use', 'Frequent breakdowns during peak summer heat', 'A renovation, addition or new tenant space that changes the load'] },
    faqs: [
      { q: 'How do I know whether to repair or replace my HVAC system?', a: 'If the system is older, repairs are becoming frequent or it struggles to keep up with Florida summers, replacement may make more sense. We inspect the equipment and give you an honest recommendation either way.' },
      { q: 'Do you install HVAC systems for businesses as well as homes?', a: 'Yes. Veterans HVAC/R installs commercial and residential HVAC systems across Northeast Florida, including rooftop package units.' },
      FAQ_EST,
    ],
    related: ['/services/air-conditioning', '/services/rooftop-units', '/services/emergency-repairs-preventative-maintenance'],
  },

  '/services/air-conditioning': {
    metaTitle: 'Air Conditioning Service & Repair in Green Cove Springs, FL | Veterans HVAC/R',
    metaDesc: 'Air conditioning installation, repair and maintenance in Green Cove Springs and Northeast Florida. Veteran-owned, 20 years of HVAC experience. Request your free estimate today.',
    h1: 'Air Conditioning Installation, Repair & Service in Northeast Florida',
    kicker: 'Air conditioning',
    lead: 'In Northeast Florida your air conditioner works nearly all year. Veterans HVAC/R installs, repairs and maintains air conditioning for homes and businesses so your comfort — and your bills — stay under control.',
    img: '/images/ventilation.jpg', alt: 'Outdoor air conditioning condenser unit beside a building',
    chips: [{ big: '20', text: 'years of HVAC expertise' }, { big: 'AC', text: 'install • repair • service' }, { big: 'NE FL', text: 'locally based' }],
    sections: [
      { h2: 'Cooling that keeps up with Florida heat and humidity', p: ['Air conditioning here is not a luxury; it is how homes stay livable and how businesses keep customers and staff comfortable. When a system falls behind, humidity builds, rooms feel sticky even at a low thermostat setting and the equipment works harder than it should.', 'Our technicians diagnose the real cause of the problem instead of guessing, explain what they find in plain language and recommend the repair, upgrade or replacement that makes sense for your situation.'], img: '/images/install.jpg', imgAlt: 'Commercial air conditioning units installed outdoors' },
      { h2: 'Residential and commercial air conditioning', p: ['From a single home to a commercial building with multiple units, we install new air conditioning systems, repair existing ones and set up preventative maintenance that helps avoid breakdowns in the hottest months.', 'Need a replacement? We help you decide between repairing and replacing, and we install the new system carefully so it performs the way it should from day one.'], img: '/images/van-night.jpg', imgAlt: 'Veterans HVAC/R owner and son beside the company van', flip: true },
    ],
    cards: { h2: 'Air conditioning services', items: [
      ['AC installation & replacement', 'New systems for homes and commercial properties.'],
      ['AC repair', 'Diagnosis and repair when your system is not cooling.'],
      ['Preventative maintenance', 'Seasonal checkups that help catch problems early.'],
      ['Rooftop AC units', 'Package units installed and serviced on commercial roofs.'],
      ['Emergency repairs', 'Fast response when a system goes down.'],
      ['Airflow & ventilation', 'Better airflow for more even, comfortable temperatures.'],
    ] },
    signs: { h2: 'Common signs your air conditioner needs attention', items: ['Warm air or weak airflow from the vents', 'Rooms that are too humid or unevenly cooled', 'Unusual noises, odors or frequent cycling on and off', 'Higher energy bills with no change in use', 'Water leaking near the indoor unit or ice on the lines'] },
    faqs: [
      { q: 'How often should an air conditioner be serviced?', a: 'Most systems benefit from a maintenance visit at least once a year, ideally before the peak summer season. Commercial and heavily used systems may benefit from more frequent attention.' },
      { q: 'Why is my AC running but my home still feels humid?', a: 'Poor sizing, airflow problems or a system that needs service can all leave humidity behind. A technician can check performance and airflow to find the cause.' },
      FAQ_BOTH,
    ],
    related: ['/services/hvac-installation', '/services/emergency-repairs-preventative-maintenance', '/services/ventilation-systems'],
  },

  '/services/heating': {
    metaTitle: 'Heating Installation & Repair in Green Cove Springs, FL | Veterans HVAC/R',
    metaDesc: 'Heating installation, repair and maintenance for homes and businesses in Green Cove Springs and Northeast Florida. Veteran-owned HVAC/R with 20 years of experience. Free estimates.',
    h1: 'Heating Installation, Repair & Maintenance in Northeast Florida',
    kicker: 'Heating',
    lead: 'Florida winters are short, but when a cold front arrives you want your heat to work the first time. Veterans HVAC/R installs, repairs and maintains heating systems for homes and commercial buildings in Green Cove Springs and across Northeast Florida.',
    img: '/images/rooftop.jpg', alt: 'Technician servicing a rooftop heating and cooling unit',
    chips: [{ big: '20', text: 'years of HVAC expertise' }, { big: 'Heat', text: 'install • repair • service' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Heating you can count on when the temperature drops', p: ['Because heating systems sit idle for much of the year, problems often show up on the first cold morning. A pre-season checkup lets us find worn parts and performance issues before you need the heat.', 'When a system does fail, we diagnose it properly, explain your options and get it back to work or recommend a replacement when repair no longer makes sense.'], img: '/images/van-day.jpg', imgAlt: 'Service van at a commercial property' },
      { h2: 'Heating for homes and commercial buildings', p: ['Many heating and cooling systems share equipment, so we often handle both together — including package and rooftop units that provide heating and air conditioning in one cabinet.', 'We work with homeowners, property managers and business owners, and we scope every job around how the space is used.'], img: '/images/install.jpg', imgAlt: 'HVAC equipment installed beside a building', flip: true },
    ],
    cards: { h2: 'Heating services', items: [
      ['Heating installation', 'New heating systems and full replacements.'],
      ['Heating repair', 'Diagnosis and repair when you have no heat or weak heat.'],
      ['Pre-season maintenance', 'Checkups before the cold season arrives.'],
      ['Package & rooftop units', 'Combined heating and cooling equipment for commercial roofs.'],
      ['Airflow checks', 'Make sure warm air reaches every room.'],
      ['Emergency repairs', 'Prompt help when a system goes down.'],
    ] },
    signs: { h2: 'Signs your heating system needs service', items: ['Little or no warm air from the vents', 'Strange noises, smells or short cycling', 'Uneven heating from room to room', 'A system that is old and has needed repeated repairs', 'Higher energy bills during cool weather'] },
    faqs: [
      { q: 'Do I need heating service in Florida?', a: 'Yes. Even with mild winters, heating equipment still needs an annual checkup so it works when the first cold snap hits.' },
      { q: 'Can you install heating and cooling together?', a: 'Yes. We install complete HVAC systems, including package and rooftop units that handle both heating and cooling.' },
      FAQ_EST,
    ],
    related: ['/services/air-conditioning', '/services/rooftop-units', '/services/hvac-installation'],
  },

  '/services/commercial-refrigeration': {
    metaTitle: 'Commercial Refrigeration Installation & Repair | Veterans HVAC/R, Northeast Florida',
    metaDesc: 'Commercial refrigeration systems installed, repaired and serviced in Green Cove Springs and Northeast Florida. Veteran-owned HVAC/R. Keep your product cold and your business running. Free estimate.',
    h1: 'Commercial Refrigeration Systems in Northeast Florida',
    kicker: 'Commercial refrigeration',
    lead: 'For restaurants, grocers and other food-service businesses, refrigeration is not optional. Veterans HVAC/R installs and services commercial refrigeration systems so your product stays at temperature and your business stays open.',
    img: '/images/refrigeration.jpg', alt: 'Evaporator unit mounted inside a commercial walk-in cooler',
    chips: [{ big: 'R', text: 'refrigeration is in our name' }, { big: '20', text: 'years of HVAC expertise' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Refrigeration you can depend on', p: ['A refrigeration failure is expensive — lost product, lost sales and lost time. That is why Veterans HVAC/R treats commercial refrigeration with the same discipline as every other job: correct installation, careful testing and honest advice about the condition of your equipment.', 'We work on commercial refrigeration systems for businesses across Northeast Florida and can coordinate refrigeration work with the HVAC and ventilation needs of the same building.'], img: '/images/walk-in.jpg', imgAlt: 'Stainless steel reach-in cooler' },
      { h2: 'Installation, repair and preventative maintenance', p: ['New system or existing equipment, we help you keep temperatures steady. Preventative maintenance catches small issues — like dirty coils or worn components — before they become emergencies.', 'When something does go wrong, we respond quickly, diagnose the cause and explain your options so you can make a decision and get back to business.'], img: '/images/van-day.jpg', imgAlt: 'Veterans HVAC/R van', flip: true },
    ],
    cards: { h2: 'Commercial refrigeration services', items: [
      ['System installation', 'Commercial refrigeration equipment installed for your space.'],
      ['Repair & diagnostics', 'Find the cause of temperature and performance problems.'],
      ['Walk-in coolers & freezers', 'Installation, repair and service.'],
      ['Reach-in units', 'Service for reach-in coolers and freezers.'],
      ['Preventative maintenance', 'Scheduled checkups that reduce breakdowns.'],
      ['Emergency repairs', 'Fast response when product is at risk.'],
    ] },
    signs: { h2: 'When to call about your refrigeration equipment', items: ['Temperatures drifting or struggling to hold', 'Ice buildup on coils or around the unit', 'Unusual noises from the compressor or fans', 'Water pooling around equipment', 'Equipment that runs constantly or cycles too often'] },
    faqs: [
      { q: 'What types of businesses do you provide refrigeration service for?', a: 'We service commercial refrigeration for businesses that rely on cold storage, such as restaurants, grocers and other food-service operations. Call us to discuss your equipment.' },
      { q: 'Do you offer emergency refrigeration repair?', a: 'Yes. Emergency repairs are one of our core services. Call the main office or off-site line and tell us what is happening.' },
      FAQ_AREA,
    ],
    related: ['/services/walk-in-reach-in-coolers-freezers', '/services/emergency-repairs-preventative-maintenance', '/commercial-hvac'],
  },

  '/services/walk-in-reach-in-coolers-freezers': {
    metaTitle: 'Walk-In & Reach-In Cooler and Freezer Service | Veterans HVAC/R, Green Cove Springs FL',
    metaDesc: 'Walk-in and reach-in cooler and freezer installation, repair and service in Green Cove Springs and Northeast Florida. Veteran-owned. Request a free estimate.',
    h1: 'Walk-In & Reach-In Coolers and Freezers in Northeast Florida',
    kicker: 'Coolers & freezers',
    lead: 'Walk-in and reach-in coolers and freezers are the backbone of food-service and retail. Veterans HVAC/R installs, repairs and services them across Green Cove Springs and Northeast Florida.',
    img: '/images/walk-in.jpg', alt: 'Stainless steel reach-in cooler with open door',
    chips: [{ big: 'Walk-in', text: '& reach-in specialists' }, { big: '20', text: 'years of HVAC expertise' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Walk-in cooler and freezer installation and repair', p: ['A walk-in cooler or freezer is only as good as the refrigeration system behind it. We install and service the equipment that keeps walk-ins at the right temperature, from evaporators inside the box to the condensing equipment outside.', 'If your walk-in is struggling to hold temperature, icing up or running constantly, we will track down the cause and give you a clear plan to fix it.'], img: '/images/refrigeration.jpg', imgAlt: 'Evaporator inside a walk-in cooler' },
      { h2: 'Reach-in coolers and freezers, handled', p: ['Reach-in units work hard in busy kitchens and stores. Dirty coils, failing fans and door problems can all cost you efficiency and product.', 'We service reach-in coolers and freezers so they stay reliable, and we help you decide when repair makes sense and when it is time to replace.'], img: '/images/van-night.jpg', imgAlt: 'Veterans HVAC/R company van', flip: true },
    ],
    cards: { h2: 'Cooler & freezer services', items: [
      ['Walk-in installation', 'Refrigeration systems for walk-in coolers and freezers.'],
      ['Walk-in repair', 'Fixes for temperature, icing and airflow problems.'],
      ['Reach-in service', 'Repair and maintenance for reach-in units.'],
      ['Coil & fan service', 'Keep heat exchange clean and efficient.'],
      ['Preventative maintenance', 'Scheduled checkups for steady temperatures.'],
      ['Emergency repairs', 'Quick response when product is at risk.'],
    ] },
    signs: { h2: 'Signs your cooler or freezer needs service', items: ['Temperature swings or slow recovery after door openings', 'Frost or ice on coils, walls or the floor', 'Water around the unit', 'Loud or unusual noises', 'Constant running'] },
    faqs: [
      { q: 'Do you repair both walk-in and reach-in units?', a: 'Yes — we install, repair and service walk-in and reach-in coolers and freezers.' },
      { q: 'What should I do if my walk-in stops cooling?', a: 'Keep the door closed to hold temperature, protect your product where you can and call us right away so we can diagnose the problem.' },
      FAQ_EST,
    ],
    related: ['/services/commercial-refrigeration', '/services/emergency-repairs-preventative-maintenance', '/commercial-hvac'],
  },

  '/services/rooftop-units': {
    metaTitle: 'Rooftop Unit (RTU) Installation & Service | Veterans HVAC/R, Northeast Florida',
    metaDesc: 'Rooftop HVAC unit installation, repair and maintenance for commercial buildings in Green Cove Springs and Northeast Florida. Veteran-owned. Free estimate.',
    h1: 'Rooftop Unit Installation, Repair & Maintenance',
    kicker: 'Rooftop units',
    lead: 'Rooftop package units cool and heat much of the commercial space in Northeast Florida. Veterans HVAC/R installs, services and maintains rooftop units so your building stays comfortable and your business stays on schedule.',
    img: '/images/rooftop.jpg', alt: 'Technician servicing a rooftop HVAC unit under an umbrella',
    chips: [{ big: 'RTU', text: 'install • repair • maintain' }, { big: '20', text: 'years of HVAC expertise' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Rooftop HVAC units for commercial buildings', p: ['Rooftop units combine heating, cooling and airflow in one package, which makes them a popular choice for retail, office and light-commercial buildings. They also live in the harshest environment — sun, heat, humidity and summer storms — so careful installation and regular maintenance matter.', 'Veterans HVAC/R handles rooftop installations and replacements and services existing units so small issues do not turn into tenant complaints.'], img: '/images/install.jpg', imgAlt: 'Commercial condensing units outside a building' },
      { h2: 'Rain or shine, we get the work done', p: ['Rooftop work is physical and detail-driven. Our technicians come prepared, protect your roof and your property and test the unit before leaving.', 'A scheduled maintenance plan for your rooftop units can help catch worn parts and airflow problems early, which is far easier than an emergency repair on the hottest day of the year.'], img: '/images/van-day.jpg', imgAlt: 'Veterans HVAC/R service van', flip: true },
    ],
    cards: { h2: 'Rooftop unit services', items: [
      ['RTU installation', 'New rooftop package units for commercial spaces.'],
      ['RTU replacement', 'Replace aging units with minimal disruption.'],
      ['Repair & diagnostics', 'Find and fix cooling, heating and airflow faults.'],
      ['Preventative maintenance', 'Scheduled checkups that extend equipment life.'],
      ['Coil & filter service', 'Keep airflow and efficiency up.'],
      ['Emergency repairs', 'Help when a rooftop unit goes down.'],
    ] },
    signs: { h2: 'When to call about your rooftop unit', items: ['The space is too warm or too cold, or uneven', 'The unit is loud, vibrating or short-cycling', 'Visible damage, rust or water pooling on the roof near the unit', 'Rising energy bills', 'Tenant or customer comfort complaints'] },
    faqs: [
      { q: 'Can you replace a rooftop unit without disrupting my business?', a: 'We plan rooftop work around your operations as much as possible. Tell us about your schedule when you request an estimate.' },
      { q: 'Do you offer maintenance for rooftop units?', a: 'Yes. Preventative maintenance is one of our core services and is especially valuable for rooftop equipment.' },
      FAQ_BOTH,
    ],
    related: ['/services/hvac-installation', '/services/emergency-repairs-preventative-maintenance', '/commercial-hvac'],
  },

  '/services/ventilation-systems': {
    metaTitle: 'Ventilation Systems Installation & Service | Veterans HVAC/R, Green Cove Springs FL',
    metaDesc: 'Ventilation system installation and service for homes and businesses in Green Cove Springs and Northeast Florida. Better airflow from a veteran-owned HVAC/R team. Free estimate.',
    h1: 'Ventilation Systems for Homes & Businesses',
    kicker: 'Ventilation',
    lead: 'Good ventilation is the “V” in HVAC/R — and it affects comfort, humidity and indoor air. Veterans HVAC/R installs and services ventilation systems for residential and commercial spaces across Northeast Florida.',
    img: '/images/ventilation.jpg', alt: 'Ventilation unit installed outside a building',
    chips: [{ big: 'V', text: 'ventilation is in our name' }, { big: '20', text: 'years of HVAC expertise' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Proper airflow, properly installed', p: ['Ventilation moves stale air out and fresh air in, supports humidity control and helps your cooling and heating work as intended. In a humid climate, poor airflow can leave spaces feeling stuffy long after the air conditioner has run.', 'We assess how air moves through your building and install ventilation equipment that fits the space and how it is used.'], img: '/images/install.jpg', imgAlt: 'Outdoor HVAC equipment' },
      { h2: 'Commercial and residential ventilation', p: ['Kitchens, storage rooms, offices and homes all have different ventilation needs. Our team works with you to match equipment to those needs and coordinates ventilation with your existing HVAC and refrigeration equipment.', 'We also service existing ventilation systems so fans, ducts and connections keep performing.'], img: '/images/van-night.jpg', imgAlt: 'Veterans HVAC/R van', flip: true },
    ],
    cards: { h2: 'Ventilation services', items: [
      ['Ventilation installation', 'New ventilation equipment for homes and businesses.'],
      ['System upgrades', 'Improve airflow in existing buildings.'],
      ['Repair & diagnostics', 'Fix noisy, weak or failing ventilation equipment.'],
      ['Airflow assessment', 'Find out where air is and is not moving.'],
      ['Preventative maintenance', 'Keep fans, filters and connections performing.'],
      ['Coordinated HVAC work', 'Ventilation planned together with cooling and heating.'],
    ] },
    signs: { h2: 'Signs you may need ventilation help', items: ['Stuffy, stale or humid rooms', 'Lingering odors', 'Condensation on windows or surfaces', 'Hot or cold spots that do not respond to the thermostat', 'Noisy or underperforming fans'] },
    faqs: [
      { q: 'Does ventilation help with humidity?', a: 'It can. Proper airflow works together with your air conditioner to manage moisture, which matters in Northeast Florida’s climate.' },
      { q: 'Do you install ventilation for both homes and businesses?', a: 'Yes — we handle ventilation for residential and commercial properties.' },
      FAQ_EST,
    ],
    related: ['/services/air-conditioning', '/services/hvac-installation', '/services/rooftop-units'],
  },

  '/services/emergency-repairs-preventative-maintenance': {
    metaTitle: 'Emergency HVAC Repair & Preventative Maintenance | Veterans HVAC/R, Northeast Florida',
    metaDesc: 'Emergency HVAC and refrigeration repairs plus preventative maintenance in Green Cove Springs and Northeast Florida. Veteran-owned, fast response. Call 904-651-4978.',
    h1: 'Emergency Repairs & Preventative Maintenance',
    kicker: 'Repairs & maintenance',
    lead: 'When a system goes down, you need someone who answers and shows up. Veterans HVAC/R provides emergency HVAC and refrigeration repairs, plus preventative maintenance that helps keep breakdowns from happening in the first place.',
    img: '/images/van-day.jpg', alt: 'Veterans HVAC/R service van parked outside a commercial building',
    chips: [{ big: 'Call', text: 'main office or off-site line' }, { big: '20', text: 'years of HVAC expertise' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Fast, focused emergency repairs', p: [`An HVAC or refrigeration failure rarely happens at a convenient time. Call the main office at ${site.phone} or the off-site line at ${site.phone2}, tell us what is happening and we will get to work on getting you back up and running.`, 'Our technicians diagnose first, explain what they find and fix the actual problem — whether that is a failed component, an airflow issue or a system at the end of its life.'], img: '/images/rooftop.jpg', imgAlt: 'Technician repairing a rooftop unit' },
      { h2: 'Preventative maintenance that pays for itself', p: ['Most breakdowns start as small problems: dirty coils, worn parts, restricted airflow, low performance. Regular maintenance finds them early, keeps equipment efficient and extends its life.', 'We offer preventative maintenance for residential and commercial HVAC, refrigeration, rooftop and ventilation equipment, scheduled around how and when you use your space.'], img: '/images/walk-in.jpg', imgAlt: 'Reach-in cooler', flip: true },
    ],
    cards: { h2: 'What we cover', items: [
      ['Emergency HVAC repair', 'Air conditioning and heating systems that have stopped working.'],
      ['Emergency refrigeration repair', 'Coolers, freezers and refrigeration that cannot hold temperature.'],
      ['Seasonal tune-ups', 'Checkups before summer and winter.'],
      ['Rooftop unit maintenance', 'Scheduled service for commercial roofs.'],
      ['Filter, coil & airflow service', 'The basics that keep equipment efficient.'],
      ['System inspections', 'A clear picture of the condition of your equipment.'],
    ] },
    signs: { h2: 'When to call right away', items: ['No cooling or no heating', 'A cooler or freezer is warming up', 'Burning smells, loud banging or grinding noises', 'Water leaking from equipment', 'A system that repeatedly trips the breaker'] },
    faqs: [
      { q: 'How do I reach you for an emergency repair?', a: `Call the main office at ${site.phone} or the off-site line at ${site.phone2}.` },
      { q: 'What does preventative maintenance include?', a: 'Typically inspection, cleaning and performance checks of key components. We tailor it to your equipment and how you use it.' },
      FAQ_AREA,
    ],
    related: ['/services/air-conditioning', '/services/commercial-refrigeration', '/services/rooftop-units'],
  },
}

/** Landing / info pages */
export const infoPages = {
  '/commercial-hvac': {
    metaTitle: 'Commercial HVAC & Refrigeration in Northeast Florida | Veterans HVAC/R',
    metaDesc: 'Commercial HVAC, rooftop units, ventilation and refrigeration installation, repair and maintenance for businesses in Green Cove Springs and Northeast Florida. Veteran-owned. Free estimate.',
    h1: 'Commercial HVAC & Refrigeration in Northeast Florida',
    kicker: 'For businesses',
    lead: 'Your business can’t afford downtime when the air conditioning or refrigeration stops. Veterans HVAC/R installs and services commercial HVAC, rooftop units, ventilation and refrigeration for businesses across Green Cove Springs and Northeast Florida.',
    img: '/images/install.jpg', alt: 'Commercial HVAC condensing units installed beside a building',
    chips: [{ big: 'HVAC/R', text: 'one team for all of it' }, { big: '20', text: 'years of HVAC expertise' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'One partner for HVAC, refrigeration and ventilation', p: ['Many businesses juggle separate contractors for cooling, refrigeration and ventilation. Veterans HVAC/R handles all of it, so there is one team to call and one standard of work.', 'We install and service rooftop units, split and package systems, walk-in and reach-in coolers and freezers, commercial refrigeration and ventilation systems.'], img: '/images/rooftop.jpg', imgAlt: 'Rooftop HVAC unit being serviced' },
      { h2: 'Built to keep your business running', p: ['We understand that your HVAC and refrigeration are part of your operation. We schedule work to limit disruption, communicate clearly and treat your property with respect.', 'Preventative maintenance programs help catch problems early so you spend less time on emergencies.'], img: '/images/walk-in.jpg', imgAlt: 'Commercial reach-in cooler', flip: true },
    ],
    cards: { h2: 'Commercial services', items: [
      ['Commercial HVAC installation', 'New systems and replacements for commercial spaces.'],
      ['Rooftop units', 'Installation, service and maintenance.'],
      ['Commercial refrigeration', 'Systems installed, repaired and serviced.'],
      ['Walk-in & reach-in units', 'Coolers and freezers for food-service and retail.'],
      ['Ventilation systems', 'Airflow solutions for commercial buildings.'],
      ['Emergency repairs & maintenance', 'Keep downtime short and problems small.'],
    ] },
    signs: { h2: 'Commercial properties we work with', items: ['Restaurants and food-service operations', 'Retail and grocery', 'Offices and light-commercial buildings', 'Property managers and owners', 'Any business with HVAC or refrigeration equipment'] },
    faqs: [
      { q: 'Do you handle both HVAC and refrigeration for businesses?', a: 'Yes. Veterans HVAC/R covers air conditioning, heating, refrigeration and ventilation under one roof.' },
      { q: 'Can you set up preventative maintenance for my building?', a: 'Yes. Contact us about your equipment and we will recommend a maintenance schedule that fits.' },
      FAQ_EST,
    ],
    related: ['/services/rooftop-units', '/services/commercial-refrigeration', '/services/walk-in-reach-in-coolers-freezers'],
  },

  '/residential-hvac': {
    metaTitle: 'Residential HVAC in Green Cove Springs, FL | Veterans HVAC/R',
    metaDesc: 'Residential air conditioning, heating and ventilation installation, repair and maintenance for homes in Green Cove Springs and Northeast Florida. Veteran-owned. Free estimates.',
    h1: 'Residential HVAC for Northeast Florida Homes',
    kicker: 'For homeowners',
    lead: 'Your home should be comfortable in every season. Veterans HVAC/R installs, repairs and maintains residential air conditioning, heating and ventilation in Green Cove Springs and across Northeast Florida.',
    img: '/images/van-night.jpg', alt: 'Veterans HVAC/R owner and his son beside the company van',
    chips: [{ big: '20', text: 'years of HVAC expertise' }, { big: 'USAF', text: 'veteran-owned' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Comfort for your home, handled by the owner’s team', p: ['Choosing an HVAC contractor means letting someone into your home. At Veterans HVAC/R you deal with a veteran-owned local business built on discipline, integrity and technical excellence.', 'We install and replace air conditioning and heating systems, repair systems that have stopped working and set up maintenance that keeps your home comfortable through Florida’s hottest months.'], img: '/images/owner.jpg', imgAlt: 'Christopher, owner of Veterans HVAC/R, with his son' },
      { h2: 'Straight answers, no pressure', p: ['When your system breaks, you want to know what is wrong and what your options are. We explain what we find in plain language, recommend what makes sense and let you decide.', 'Ready to talk? Request a free estimate and we will review your request and contact you.'], img: '/images/install.jpg', imgAlt: 'Installed HVAC equipment', flip: true },
    ],
    cards: { h2: 'Residential services', items: [
      ['AC installation & replacement', 'A new system sized and installed for your home.'],
      ['AC repair', 'Fast diagnosis when your home stops cooling.'],
      ['Heating service', 'Installation, repair and tune-ups.'],
      ['Ventilation', 'Better airflow and fresher indoor air.'],
      ['Preventative maintenance', 'Seasonal checkups that help avoid breakdowns.'],
      ['Emergency repairs', 'Help when you need it.'],
    ] },
    signs: { h2: 'Why homeowners call us', items: ['Air conditioner not keeping up in summer', 'Old system and rising repair costs', 'Uneven temperatures between rooms', 'Higher energy bills', 'Peace of mind from a veteran-owned local team'] },
    faqs: [
      { q: 'Do you service homes?', a: 'Yes. We install and service residential air conditioning, heating and ventilation throughout Northeast Florida.' },
      { q: 'How do I schedule an estimate for my home?', a: `Click Free Estimate and fill in the short form, or call ${site.phone}.` },
      FAQ_AREA,
    ],
    related: ['/services/air-conditioning', '/services/heating', '/services/hvac-installation'],
  },

  '/service-area': {
    metaTitle: 'HVAC Service Area — Green Cove Springs & Northeast Florida | Veterans HVAC/R',
    metaDesc: 'Veterans HVAC/R is based in Green Cove Springs, FL and services Northeast Florida including Clay County and the greater Jacksonville area. Call 904-651-4978 for a free estimate.',
    h1: 'HVAC Service Area: Green Cove Springs & Northeast Florida',
    kicker: 'Where we work',
    lead: `Veterans HVAC/R is based in ${site.city}, Florida, and services Northeast Florida for both businesses and homes. Call us to confirm service at your address.`,
    img: '/images/van-night.jpg', alt: 'Veterans HVAC/R company van',
    chips: [{ big: 'Green Cove', text: 'Springs, FL — home base' }, { big: 'NE FL', text: 'servicing the region' }, { big: 'Free', text: 'estimates' }],
    sections: [
      { h2: 'Local HVAC and refrigeration service', p: [`Our home base is ${site.city} in Clay County, on the western shore of the St. Johns River. From here we serve customers across Northeast Florida with air conditioning, heating, refrigeration and ventilation service.`, 'Being local matters: we know the climate, the building stock and the businesses in the area, and we can respond when something breaks.'], img: '/images/van-day.jpg', imgAlt: 'Service van outside a commercial building' },
      { h2: 'Communities we serve', p: ['We service Green Cove Springs and surrounding Northeast Florida communities, including areas across Clay County and the greater Jacksonville region such as Orange Park, Fleming Island, Middleburg and Jacksonville. Not sure if we cover your address? Call the main office or send us a quick message.'], img: '/images/rooftop.jpg', imgAlt: 'Rooftop HVAC service', flip: true },
    ],
    cards: { h2: 'Service available near you', items: [
      ['Green Cove Springs', 'Home base — residential and commercial service.'],
      ['Clay County', 'Orange Park, Fleming Island, Middleburg and surrounding communities.'],
      ['Jacksonville area', 'Commercial refrigeration, rooftop units and HVAC.'],
      ['Northeast Florida', 'Contact us to confirm service at your address.'],
    ] },
    signs: { h2: 'What we service in our area', items: ['Air conditioning and heating', 'Commercial refrigeration', 'Walk-in and reach-in coolers & freezers', 'Rooftop units', 'Ventilation systems'] },
    faqs: [FAQ_AREA, FAQ_BOTH, FAQ_EST],
    related: ['/services/air-conditioning', '/services/commercial-refrigeration', '/contact'],
  },
}

export const allFaqs = [
  FAQ_AREA, FAQ_BOTH, FAQ_EST,
  { q: 'Is Veterans HVAC/R veteran-owned?', a: 'Yes. The company is owned by Christopher, who brings 20 years of HVAC expertise along with nearly two decades of service in the Air Force.' },
  { q: 'What services do you offer?', a: 'Commercial and residential HVAC installations, air conditioning, heating, commercial refrigeration, walk-in and reach-in coolers and freezers, rooftop units, ventilation systems, emergency repairs and preventative maintenance.' },
  { q: 'Do you offer emergency repairs?', a: `Yes. Call the main office at ${site.phone} or the off-site line at ${site.phone2}.` },
  { q: 'How long has Veterans HVAC/R been in business?', a: 'We launched the business five years ago, building on 20 years of HVAC expertise.' },
  { q: 'Do you install rooftop units?', a: 'Yes. We install, service and maintain rooftop units for commercial buildings.' },
]
