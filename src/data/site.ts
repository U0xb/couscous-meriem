// Shop information (from the Google Maps listing and the legal registry).
export const site = {
  name: 'Chez Meriem',
  legalName: 'Couscous Meriem — Pâtisserie orientale',
  address: {
    street: '134 rue Saint-Julien',
    zip: '76100',
    city: 'Rouen',
  },
  /** The shop is located inside another business, as shown on Google Maps. */
  insideOf: 'Menthe à l’O',
  geo: { lat: 49.426416, lng: 1.0753146 },
  phone: '02 35 62 81 92',
  email: 'contact@couscousmeriem.fr', // TODO: create this mailbox
  priceRange: '10–20 €',
  // Opens Google Maps directly on the route to the shop, starting from the visitor's position.
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Couscous Meriem Pâtisserie orientale, 134 Rue Saint-Julien, 76100 Rouen'),
  // The shop's Google Maps listing (reviews, photos).
  mapsUrl:
    'https://www.google.com/maps/place/Couscous+Meriem+P%C3%A2tisserie+orientale/@49.426416,1.0753146,17z/data=!4m6!3m5!1s0x47e0dfab17c59e75:0x11693ebb607e6397!8m2!3d49.426416!4d1.0753146',
  facebook: 'https://www.facebook.com/profile.php?id=100092575084998',
  instagram: 'https://www.instagram.com/meriem_patisserieortientale/',

  // Opening hours. day: 0 = Monday … 6 = Sunday. Each slot is [open, close].
  hours: [
    { day: 0, slots: [] },
    { day: 1, slots: [['09:00', '14:00'], ['17:30', '21:00']] },
    { day: 2, slots: [['09:00', '14:00'], ['17:30', '21:00']] },
    { day: 3, slots: [['09:00', '14:00'], ['17:30', '21:00']] },
    { day: 4, slots: [['09:00', '14:00'], ['17:30', '21:00']] },
    { day: 5, slots: [['09:00', '14:00'], ['17:30', '21:00']] },
    { day: 6, slots: [['09:00', '14:00']] },
  ] as { day: number; slots: [string, string][] }[],

  // Legal information (mentions légales)
  company: {
    name: 'POWER FOOD EKH RESTAURANT',
    form: 'SAS (société par actions simplifiée)',
    siren: '852 152 719',
    capital: '', // TODO: share capital, e.g. '1 000 €'
    director: '', // TODO: name of the president (publication director)
  },
  host: {
    name: 'GetCaas',
    address: '', // TODO: GetCaas postal address
    website: 'https://getcaas.io',
  },
};

/** Monday-based weekday (0 = Monday) of a 'YYYY-MM-DD' date. */
export function weekdayOf(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

/** True if the shop is open on `date` ('YYYY-MM-DD') at `time` ('HH:MM'). */
export function isOpenAt(date: string, time: string) {
  const day = site.hours.find((h) => h.day === weekdayOf(date));
  return Boolean(day?.slots.some(([open, close]) => time >= open && time <= close));
}
