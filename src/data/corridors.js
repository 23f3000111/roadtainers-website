// ISO 3166-1 numeric codes used by world-atlas topojson (geo.id)
export const COUNTRIES = ['404', '800', '646', '834', '728', '180'];
// Human-readable names for display (KE, UG, RW, TZ, SS, DRC)
export const COUNTRY_NAMES = ['Kenya', 'Uganda', 'Rwanda', 'Tanzania', 'South Sudan', 'DRC'];

export const cities = [
  { name: 'Mombasa',     coords: [39.6682,  -4.0435], type: 'hub'     },
  { name: 'Nairobi',     coords: [36.8219,  -1.2921], type: 'hub'     },
  { name: 'Kampala',     coords: [32.5825,   0.3476], type: 'hub'     },
  { name: 'Kigali',      coords: [30.0619,  -1.9441], type: 'hub'     },
  { name: 'Juba',        coords: [31.5825,   4.8517], type: 'hub'     },
  { name: 'Dar es Salaam', coords: [39.2083,-6.7924], type: 'hub'     },
  { name: 'Lubumbashi',  coords: [27.4793, -11.6610], type: 'hub'     },
  { name: 'Kisumu',      coords: [34.7680,  -0.0917], type: 'service' },
  { name: 'Eldoret',     coords: [35.2698,   0.5143], type: 'service' },
  { name: 'Malaba',      coords: [34.2756,   0.6376], type: 'service' },
  { name: 'Goma',        coords: [29.2356,  -1.6792], type: 'service' },
  { name: 'Bukavu',      coords: [28.8472,  -2.5083], type: 'service' },
  { name: 'Wau',         coords: [27.9783,   7.7019], type: 'service' },
];

export const corridors = [
  {
    id: 'mombasa-kigali',
    label: 'Mombasa → Nairobi → Kampala → Kigali',
    points: [
      [39.6682, -4.0435],
      [36.8219, -1.2921],
      [35.2698,  0.5143],
      [34.2756,  0.6376],
      [32.5825,  0.3476],
      [30.0619, -1.9441],
    ],
  },
  {
    id: 'mombasa-juba',
    label: 'Mombasa → Nairobi → Juba',
    points: [
      [39.6682, -4.0435],
      [36.8219, -1.2921],
      [35.2698,  0.5143],
      [31.5825,  4.8517],
    ],
  },
  {
    id: 'dar-lubumbashi',
    label: 'Dar es Salaam → Lubumbashi (via Tanzania)',
    points: [
      [39.2083, -6.7924],
      [35.7516, -6.1630],
      [31.6133, -8.9094],
      [27.4793, -11.6610],
    ],
  },
  {
    id: 'mombasa-goma',
    label: 'Mombasa → Kampala → Goma (DRC East)',
    points: [
      [39.6682, -4.0435],
      [36.8219, -1.2921],
      [32.5825,  0.3476],
      [29.2356, -1.6792],
    ],
  },
];
