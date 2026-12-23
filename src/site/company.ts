/** Facts from https://auto-dom.ro/contact.html, read on 23 December 2026. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'https://auto-dom.ro/'
export const company = {
  /** "Contact service" */
  service: phone('0746 133 450'),
  serviceMail: 'service@auto-dom.ro',
  /** Telephone and fax of the workshop */
  desk: phone('0265 413 561'),
  chief: { name: 'Szabo Csaba', phone: phone('0744 502 562'), mail: 'csaba@auto-dom.ro' },
  office: phone('0265 412 833'),
  accountsMail: 'contabilitate@auto-dom.ro',
  manager: { name: 'Domocos Ioan', mail: 'domokos@auto-dom.ro' },
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Plopilor 19, Luduș, Mureș'),
}
