export type Phone = { show: string; href: string }

/** Contact page of the firm, https://infraplan.ro/contact.html */
export const company = {
  legal: 'S.C. Infra Plan S.R.L.',
  phone: { show: '021 337 32 37', href: 'tel:+40213373237' } as Phone,
  phone2: { show: '0372 715 566', href: 'tel:+40372715566' } as Phone,
  fax: '021 337 32 37',
  email: 'office@infraplan.ro',
  reg: 'J40/1936/2001',
  vat: 'RO 13722381',
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Jiului 143, Sector 1, București'),
}
export const official = 'https://infraplan.ro/'
export const img = (file: string) => `https://infraplan.ro/images/${file}`
