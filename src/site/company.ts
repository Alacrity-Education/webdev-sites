/** Facts from http://mancarmotors.ro/ (all pages), read on 23 December 2026. The pages carry no date. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'http://mancarmotors.ro/'
export const company = {
  name: 'Mancar Motors',
  office: phone('0241 619 126'),
  mobile: phone('0722 273 336'),
  fax: ['0341 103 380', '0241 619 338'],
  emails: ['office@mancarmotors.ro', 'mancarmotorsmanea@yahoo.com'],
  street: 'Str. Alexandru Alexandridi nr. 2',
  area: 'Zona Baba Novac',
  town: 'Constanța',
  /** A search for the address: the company publishes no point on a map. */
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Alexandru Alexandridi 2, Constanța')}`,
}
