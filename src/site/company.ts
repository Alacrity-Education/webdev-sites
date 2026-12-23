/** Contact details of the firm. */
export type Phone = { show: string; href: string }
const phone = (digits: string): Phone => ({
  show: digits.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'),
  href: `tel:+4${digits}`,
})

export const company = {
  name: 'Denafel',
  legal: 'S.C. Denafel S.R.L.',
  phone: phone('0728072840'),
  fax: phone('0249433498'),
  emails: ['contact@denafel.ro', 'dena_fel@yahoo.com'],
  /** A search for the written address. */
  map: 'https://www.google.com/maps/search/?api=1&query=Strada+Constructorului+3%2C+Slatina%2C+Olt',
  facebook: 'https://www.facebook.com/1414243191919155',
}
