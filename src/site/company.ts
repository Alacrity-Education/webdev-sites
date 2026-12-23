/** Facts from https://www.automarc.ro/ (all seven pages), read on 23 December 2026. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'https://www.automarc.ro/'
export const quoteForm = `${official}cerere-ofertapiese-auto-bistrita/`
export const privacy = `${official}politica-de-confidentialitate/`

export const phones = {
  itp: phone('0787 651 027'),
  service: phone('0753 109 374'),
  serviceMobile: [phone('0753 109 323'), phone('0753 109 321')],
  serviceFax: phone('0263 235 629'),
  shop: phone('0744 954 155'),  /** Published without a department */
  others: [phone('0753 109 312'), phone('0744 626 750'), phone('0263 231 757')],
}
export const emails = { office: 'office@automarc.ro', shop: 'magazin@automarc.ro', service: 'service@automarc.ro' }

/** Map links published by the firm; `x` and `y` place the pin on public/harta.svg. */
export const places = {
  service: { street: 'Str. Lucian Blaga', no: 'nr. 17A', hours: '8:00–16:30', map: 'https://maps.app.goo.gl/bwXAds6e1zPbcfNs9', x: 64.6, y: 16.6 },
  shop: { street: 'Str. General Grigore Bălan', no: 'nr. 32', hours: '8:00–17:00', map: 'https://maps.app.goo.gl/CoDu4k9MsrdaxBASA', x: 43.9, y: 81.7 },
}
export type Place = keyof typeof places

export const works = {
  repairs: ['Reparații mecanice', 'Reparații electrice', 'Reparații climă auto', 'Încărcare climă (freon)'],
  checks: ['Diagnoză auto computerizată', 'Test suspensie', 'Test frânare', 'Reglaj direcție', 'Reglaj faruri'],
}
