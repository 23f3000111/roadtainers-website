export const services = [
  {
    slug: 'heavy-transport',
    title: 'Heavy Transport',
    short: 'Oversized and abnormal transport hauling up to 120 tonnes across regional corridors.',
    image: '/images/Transport.jpg',
    body: [
      'Roadtainers operates one of the largest specialised heavy-haulage fleets in East Africa. From mining equipment to power-generation units, our prime movers and low-bed trailers move loads that ordinary carriers cannot.',
      'Our heavy-transport division is supported by route surveys, escort vehicles where required, and 24/7 GPS visibility — so your asset arrives on time, intact, and safely.',
    ],
    bullets: ['Up to 120-tonne capacity', 'Specialised low-bed and modular trailers', 'Route surveys and escort coordination', 'Full insurance cover'],
  },
  {
    slug: 'container-haulage',
    title: 'Container Haulage',
    short: 'Port-to-door container movement with full documentation and GPS tracking.',
    image: '/images/Tractor Trailers.jpg',
    body: [
      'We move 20ft, 40ft, and high-cube containers from the Port of Mombasa to inland destinations across Kenya, Uganda, Rwanda, Tanzania, South Sudan, and DRC.',
      'Our fleet of modern tractor units and skeletal trailers is matched to your container weight and route, with all customs and transit documentation handled in-house.',
    ],
    bullets: ['20ft / 40ft / HC containers', 'Mombasa to Kampala, Kigali, Juba, Lubumbashi', 'Customs and transit documentation', 'GPS tracking and corridor visibility'],
  },
  {
    slug: 'tanker-services',
    title: 'Tanker Services',
    short: 'ISO-certified tankers for fuel, water, chemicals and bulk liquid cargo.',
    image: '/images/General Cargo.jpg',
    body: [
      'Roadtainers operates a dedicated tanker fleet for petroleum products, edible oils, water, and approved bulk chemicals — all ISO-certified and route-approved.',
      'Drivers are trained in hazardous-cargo handling and emergency response, and every tank is inspected and calibrated on a published schedule.',
    ],
    bullets: ['ISO-certified tanks', 'Fuel, water, edible oils, bulk chemicals', 'HAZMAT-trained drivers', 'Calibration and inspection records'],
  },
  {
    slug: 'crane-services',
    title: 'Crane Services',
    short: 'Mobile and crawler cranes up to 200 tonnes for heavy lifting and project cargo.',
    image: '/images/Lifting Facilities.jpg',
    body: [
      'Our crane division supports project sites, port operations, and industrial lifts with mobile and crawler cranes ranging from 25 to 200 tonnes.',
      'Every lift is planned with method statements, lifting calculations, and a competent appointed person — fully compliant with OSHA Kenya.',
    ],
    bullets: ['25 to 200-tonne mobile and crawler cranes', 'Lift planning and method statements', 'OSHA-compliant operations', 'Project cargo specialists'],
  },
  {
    slug: 'general-cargo',
    title: 'General Cargo',
    short: 'Curtain-side, flatbed, and box trucks for palletised and break-bulk freight.',
    image: '/images/General Cargo.jpg',
    body: [
      'For everyday distribution — palletised goods, building materials, packaged products — our general-cargo fleet of flatbeds, curtain-siders and box trucks runs scheduled corridors across the region.',
      'We consolidate part-loads and run dedicated full-truck movements to fit your supply chain.',
    ],
    bullets: ['Flatbed, curtain-side, and box trucks', 'Full-truck and part-load options', 'Palletised and break-bulk', 'Scheduled regional corridors'],
  },
  {
    slug: 'local-shunting',
    title: 'Local Shunting',
    short: 'Port-area container shunting, terminal-to-CFS moves, and last-mile delivery in Mombasa.',
    image: '/images/Centralized Facilities.jpg',
    body: [
      'Roadtainers handles high-volume container shunting between Kilindini Port, CFSs, and ICDs across the Mombasa metropolitan area — keeping your imports moving and your demurrage under control.',
      'Our local-shunting fleet is on call 24/7 with KPA-cleared drivers and direct gate access.',
    ],
    bullets: ['Port to CFS and ICD', '24/7 dispatch from Mombasa yard', 'KPA-cleared drivers', 'Demurrage and detention management'],
  },
  {
    slug: 'workshop',
    title: 'Workshop & Maintenance',
    short: 'In-house workshop for fleet servicing, repairs, and roadside support.',
    image: '/images/Workshop.jpg',
    body: [
      'Our purpose-built workshop in Mombasa keeps our own fleet — and partner fleets — on the road. We carry parts for major European and Japanese truck brands and run a roadside-recovery team across the Northern Corridor.',
    ],
    bullets: ['Scheduled preventive maintenance', 'Engine, drivetrain, and trailer repairs', 'Roadside recovery on the Northern Corridor', 'Parts for Mercedes, Scania, Volvo, Isuzu, Hino'],
  },
  {
    slug: 'transit-facilities',
    title: 'Transit Facilities',
    short: 'Yards, transit warehousing, and consolidation across our network.',
    image: '/images/Transit Facilities.jpg',
    body: [
      'Beyond moving cargo, we provide secure transit yards and consolidation points along the corridor — so your cargo never sits in the open and your supply chain stays continuous.',
    ],
    bullets: ['Secure transit yards', 'Consolidation and deconsolidation', 'Bonded and unbonded options', 'CCTV and 24/7 security'],
  },
];

export const findService = (slug) => services.find(s => s.slug === slug);
