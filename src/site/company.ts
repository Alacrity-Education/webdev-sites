/** Facts from http://www.adpaneuro.ro/ (header, footer, "Despre noi", "Termeni si conditii", "Contact"), read on 22 December 2026. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })
const site = 'https://www.adpaneuro.ro'

export const official = 'http://www.adpaneuro.ro/'
export const company = {
  name: 'AD Paneuro',
  legal: 'S.C. PANEURO PIESE ȘI ACCESORII AUTO S.R.L.',
  service: phone('0747 054 530'),
  itp: phone('0740 222 240'),
  parts: phone('0726 196 051'),
  office: phone('0248 223 060'),
  email: 'office@adpaneuro.ro',
  /** The point the firm's own map is centred on. */
  map: 'https://www.google.com/maps/search/?api=1&query=44.81211,24.95617',
  facebook: 'https://www.facebook.com/AdPaneuro',
}
/** The firm's own pages: forms are linked, never copied. */
export const pages = {
  booking: `${site}/pagina/programare.html`,
  quote: `${site}/pagina/cere-oferta.html`,
  contact: `${site}/pagina/contact.html`,
  terms: `${site}/pagina/termeni-si-conditii.html`,
  about: `${site}/pagina/despre-noi.html`,
  project: `${site}/pagina/cofinantare.html`,
  projectDetails: `${site}/pagina/cofinantare-adpaneuro.html`,
}
/** From the notice at https://www.advira.ro/, read on 22 December 2026. */
export const shop = {
  url: 'https://www.advira.ro/',
  phones: [phone('0744 756 440'), phone('0729 323 060'), phone('0248 223 060')],
  emails: ['comenzi@advira.ro', 'office@advira.ro'],
}
