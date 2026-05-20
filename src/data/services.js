export const services = [
  {
    slug: 'transport',
    title: 'Transport',
    short: 'Long-haul road transport across East Africa with a GPS-tracked fleet and full in-house support.',
    image: '/images/Transport.jpg',
    body: [
      'Our road transport division moves freight across the Northern Corridor every day — from Mombasa to Nairobi, Kampala, Kigali, Juba and points beyond. Every unit is GPS- and ECTS-tracked so you, our customs partners, and our control room see the same picture in real time.',
      'Because we maintain our own fleet, we control our own performance — no excuses, no subcontractors, no surprises.',
    ],
    bullets: [
      'GPS / ECTS tracking on every unit',
      'Well-maintained transport resources',
      'In-house tires, spares and fuelling facility',
      'Documentation handled end-to-end',
    ],
  },
  {
    slug: 'tractor-trailers',
    title: 'Tractor Trailers',
    short: 'A specialised trailer fleet for oil & gas, project cargo and heavy freight.',
    image: '/images/Tractor Trailers.jpg',
    body: [
      'Roadtainers operates one of the most versatile trailer fleets in East Africa. From oil-and-gas project equipment to bulk and palletised freight, we match the right trailer to the right load.',
      'Our low-loader fleet handles 20-to-135-tonne payloads — abnormal loads, drilling equipment, transformers, mining gear — anything that needs serious axle counts and a proper route plan.',
    ],
    bullets: [
      'Tippers',
      'Oil tankers',
      'Low loaders 20–135 tonnes for oil & gas equipment',
      'Flatbeds',
      'Sided trailers',
      'Cover / box-body trailers',
    ],
  },
  {
    slug: 'lifting-facilities',
    title: 'Lifting Facilities',
    short: 'In-house cranes and forklifts for heavy lifts, project cargo and yard handling.',
    image: '/images/Lifting Facilities.jpg',
    body: [
      'Our lifting division supports project sites, port operations and our own transit yards. We carry everything from forklifts for daily container moves to 50-tonne mobile cranes for industrial lifts.',
      'Every lift is planned with a method statement, lift calculation and competent appointed person — fully compliant with OSHA Kenya.',
    ],
    bullets: [
      'Three 50-tonne cranes',
      'One 30-tonne crane',
      'Two forklifts: 13-tonne, 10-tonne and 2-tonne',
      'OSHA-compliant lift planning',
    ],
  },
  {
    slug: 'transit-facilities',
    title: 'Transit Facilities',
    short: 'An 18-acre secured transit yard 3.5 km from the Port of Mombasa, with bonded warehousing.',
    image: '/images/Transit Facilities.jpg',
    body: [
      'Just 3.5 kilometres from Kilindini Port, our 18-acre transit facility keeps your cargo flowing without exposure to demurrage or weather. A resident Customs officer means clearance queries are answered on the spot, not by email three days later.',
      'We back the transit yard with 104,000 sq m of warehousing space and a dedicated weigh-bridge, all on a 4-acre all-weather surface.',
    ],
    bullets: [
      '3.5 km from the Port of Mombasa',
      '18-acre fully secured transit yard',
      'Handling all exports and imports',
      'Resident Customs officer on site',
      '104,000 sq m of warehousing space',
      'Weigh-bridge facilities on a 4-acre all-weather yard',
    ],
  },
  {
    slug: 'general-cargo',
    title: 'General Cargo',
    short: 'End-to-end logistics and transport solutions for everyday freight across the region.',
    image: '/images/General Cargo.jpg',
    body: [
      'For the day-to-day flow of cargo that keeps East African business moving — palletised goods, building materials, packaged products — we provide consolidated and full-truck movements on scheduled corridors.',
      'We handle the documentation, the cross-border clearance, and the tracking, so your operations team gets one number to call.',
    ],
    bullets: [
      'Full-truck and part-load options',
      'Scheduled regional corridors',
      'Documentation handled in-house',
      'GPS tracking with corridor visibility',
    ],
  },
  {
    slug: 'workshop',
    title: 'Workshop',
    short: 'A fully fledged workshop for major engine, gearbox, trailer and chassis repair.',
    image: '/images/Workshop.jpg',
    body: [
      'Our Mombasa workshop keeps our own fleet — and partner fleets — on the road. We carry parts inventory for major European and Japanese truck brands and run a roadside-recovery team across the Northern Corridor.',
      'Whatever the issue — engine, gearbox, trailer construction, chassis — we fix it in-house, with the time and care a proper repair needs.',
    ],
    bullets: [
      'Major engine and gearbox maintenance',
      'Trailer construction and repair',
      'Chassis repair',
      'Roadside recovery on the Northern Corridor',
    ],
  },
  {
    slug: 'local-shunting',
    title: 'Local Shunting',
    short: 'High-volume port-area shunting, terminal-to-CFS moves and last-mile delivery in Mombasa.',
    image: '/images/Centralized Facilities.jpg',
    body: [
      'Roadtainers handles container shunting between Kilindini Port, CFSs and ICDs across the Mombasa metropolitan area — keeping your imports moving and your demurrage under control.',
      'Our local-shunting fleet is on call 24/7 with KPA-cleared drivers and direct gate access.',
    ],
    bullets: [
      'Port to CFS and ICD',
      '24/7 dispatch from Mombasa yard',
      'KPA-cleared drivers',
      'Demurrage and detention management',
    ],
  },
];

export const findService = (slug) => services.find(s => s.slug === slug);
