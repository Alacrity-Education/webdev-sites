/** Contact data as published on inter-expres.ro, read on 23 December 2026. */
export const OFFICIAL = 'https://inter-expres.ro/'
export const NAME = 'Inter-Expres'
export const LEGAL = 'Inter Expres SRL'
export const TOWN = 'Câmpulung\u00a0Muscel'
export const COUNTY = 'județul Argeș'
export const POSTCODE = '115100'
export const SLOGAN = 'Cu plăcere în sprijinul dumneavoastră din 1991'
export const HOURS = 'Luni–Vineri, 09:00–16:00'

export type Department = {
  id: string
  name: string
  what: string
  phone: string
  phoneLabel: string
  street?: string
  map?: string
}
const map = (street: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, Câmpulung, Argeș`)}`

export const transport: Department = {
  id: 'transport',
  name: 'Transport rutier de marfă',
  what: 'Intern și internațional',
  phone: '0740 144 436',
  phoneLabel: 'Telefon mobil',
}
export const shop: Department = {
  id: 'magazin',
  name: 'Magazin de piese auto',
  what: 'Piese pentru autoturisme de producție internă și internațională',
  phone: '0248 512 377',
  phoneLabel: 'Telefon / fax',
  street: 'Str. Negru Vodă nr. 204',
  map: map('Strada Negru Vodă 204'),
}
export const wholesale: Department = {
  id: 'en-gross',
  name: 'Piese auto en-gross',
  what: 'Piese de schimb pentru autoturisme de fabricație internă',
  phone: '0248 512 568',
  phoneLabel: 'Telefon / fax',
  street: 'Str. Traian, bl. D1, parter',
  map: map('Strada Traian bloc D1'),
}
export const departments = [transport, shop, wholesale]

/** Main suppliers, in the order the company lists them. */
export const suppliers = [
  'Electroprecizia Săcele', 'Mefin Sinaia', 'Auto Grup CMB', 'Orizont SA',
  'Agro Dur Filter Impex SRL', 'Racord GT Exclusiv SRL', 'Astral Mobil SA', 'Midas Com SRL',
]
