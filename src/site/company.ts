import type { Hours } from './dates'

/** Facts from https://www.rollserv.ro/ (home, contact, ITP), read on 23 December 2026. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'https://www.rollserv.ro/'
export const company = {
  legal: 'S.C. Roll Serv S.R.L.',
  phone: phone('0238 710 848'),
  email: 'receptieturisme@rollserv.ro',
  street: 'Strada Principală nr. 2A',
  village: 'sat Gura Câlnăului, comuna Vadu Pașii',
  county: 'județul Buzău, 127653',
  /** The point marked on the map of the contact page. */
  map: 'https://www.google.com/maps/search/?api=1&query=45.1907006,26.8410043',
  shop: 'https://www.rollserv.ro/magazin/',
  usedParts: 'http://www.autorolla.ro/',
  facebook: 'https://www.facebook.com/pages/ROLL-SERV/1594270414135035',
}
export const mail = (subject: string) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}`

/** Contact page. The home page has 16:30 on Thursday; the earlier closing time is the safe one. */
export const hours: Hours = {
  week: [
    ['8:00', '16:30'],
    ['8:00', '16:30'],
    ['8:00', '16:30'],
    ['8:00', '16:00'],
    ['8:00', '16:30'],
    ['8:00', '13:00'],
    null,
  ],
  special: { periods: [] },
}

export const makes =
  'VW, Opel, Audi, BMW, Mercedes, Skoda, Daewoo, Mitsubishi, Ford, Nissan, Renault, Peugeot, Honda, Fiat și altele'
