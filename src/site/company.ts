/** Facts from https://cibatex.ro/ (all three pages), read on 23 December 2026. The pages carry no dates. */
export const official = 'https://cibatex.ro/'
export const company = {
  legal: 'CIBATEX SRL',
  slogan: 'Noi îți tratăm mașina cu respect',
  phone: { show: '0256 473 311', href: 'tel:+40256473311' },
  fax: '0256 407 235',
  street: 'Str. Horea, nr. 8',
  town: '300341 Timișoara',
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Horea 8, Timișoara')}`,
}

/** The order of https://cibatex.ro/servicii.html. */
export const services = [
  'Reparații ale caroseriei',
  'Vopsitorie auto',
  'Tinichigerie auto',
] as const
