/** Facts from http://www.imaxim.ro/ (all pages), read on 22 December 2026. The pages carry no dates. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'http://www.imaxim.ro/'
export const readOn = '22 decembrie 2026'
export const company = {
  name: 'Imaxim',
  slogan: 'Maxim de seriozitate',
  booking: phone('0733 118 822'),
  office: phone('0244 545 019'),
  office2: phone('0344 101 220'),
  director: phone('0733 341 111'),
  workshop: phone('0733 671 111'),
  email: 'office@imaxim.ro',
  street: 'Str. Apelor, colț cu Mihai Bravu',
  town: 'Ploiești',
  cif: 'RO5500414',
  reg: 'J29/880/1994',
  iban: 'RO93 RNCB 3900 0007 0291 0001',
  bank: 'BCR Ploiești',
  /** A search for the street corner: the company publishes no point on a map. */
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Apelor colț cu Strada Mihai Bravu, Ploiești')}`,
}

export const serviceHours = [['Luni–vineri', '08:00–17:00']] as const
export const itpHours = [
  ['Luni–vineri', '08:30–19:30'],
  ['Sâmbătă', '08:30–12:30'],
] as const

/** Table on http://www.imaxim.ro/detalii: lei, VAT included. */
export const priceColumns = ['I.T.P.', 'Rev. siguranță', 'Rev. poluare', 'Rev. altele'] as const
export const prices = [
  { type: 'Autoturism', lei: [180, 70, 50, 40] },
  { type: 'Microbuze, utilitare, auto mixte cu M.T.M.A. până la 3,5 tone inclusiv', lei: [250, 100, 70, 50] },
  { type: 'Autoturisme 4x4, SUV și Euro 6', lei: [200, 90, 60, 40] },
  { type: 'Autoturisme cu GPL', lei: [200, 70, 70, 40] },
]
