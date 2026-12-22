/** Facts from https://www.denafel.ro/ (page header and footer, "Contact"), read on 22 December 2026. */
export type Phone = { show: string; href: string }
const phone = (digits: string): Phone => ({
  show: digits.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'),
  href: `tel:+4${digits}`,
})
const page = (id: number) => `https://www.denafel.ro/?page_id=${id}`

export const official = 'https://www.denafel.ro/'
export const company = {
  name: 'Denafel',
  legal: 'S.C. Denafel S.R.L.',
  phone: phone('0728072840'),
  fax: phone('0249433498'),
  emails: ['contact@denafel.ro', 'dena_fel@yahoo.com'],
  /** A search for the written address: the firm publishes no exact point. */
  map: 'https://www.google.com/maps/search/?api=1&query=Strada+Constructorului+3%2C+Slatina%2C+Olt',
  facebook: 'https://www.facebook.com/1414243191919155',
}
/** The firm's own pages. */
export const pages = {
  itp: page(7),
  law: page(23),
  papers: page(24),
  validity: page(26),
  tachographs: page(8),
  alignment: page(57),
  contact: page(9),
}
