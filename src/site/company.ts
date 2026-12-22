/** Facts from https://www.automobileviena.ro/ (home, contact and towing pages), read on 22 December 2026. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'https://www.automobileviena.ro/'
export const company = {
  name: 'Automobile Viena',
  towing: phone('0740 256 484'),
  office: phone('0264 403 112'),
  mobile: phone('0786 523 198'),
  fax: '0264 403 113',
  email: 'office@automobileviena.ro',
  street: 'DN1–E60, nr. 1A',
  town: 'Gilău, județul Cluj',
  /** A search for the address: the company publishes no point on a map. */
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('DN1 E60 nr. 1A, Gilău, Cluj')}`,
}
export const makes = ['DAF', 'Iveco', 'MAN', 'Mercedes', 'Renault', 'Scania', 'Volvo']
