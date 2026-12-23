import type { Hours } from './dates'

/** Facts from https://autovariant.ro/, read on 23 December 2026. The page has no date for prices and hours. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const official = 'https://autovariant.ro/'
export const read = '23 decembrie 2026'

export type Point = {
  id: string
  name: string
  street: string
  sector: string
  phones: Phone[]
  fax?: string
  email: string
  map: string
  hours: Hours
  services: string[]
}

export const points: Point[] = [
  {
    id: 'ion-mihalache',
    name: 'Ion Mihalache',
    street: 'Bd. Ion Mihalache nr. 259',
    sector: 'sector 1, București',
    phones: [phone('0784 291 851'), phone('021 224 03 07')],
    fax: '021 224 03 02',
    email: 'autovariant@anvelope-service.ro',
    map: map('Bulevardul Ion Mihalache 259, București'),
    hours: {
      week: [...Array(5).fill(['07:30', '22:00']), ['07:30', '21:00'], ['09:00', '19:00']],
      special: { periods: [] },
    },
    services: [
      'Geometrie 3D',
      'Mecanică auto',
      'Încărcare freon',
      'Vânzări anvelope și jante',
      'Echilibrat roți',
      'Îndreptat jante aliaj',
      'Roluit jante tablă',
      'Presiune cu azot',
    ],
  },
  {
    id: 'petricani',
    name: 'Petricani',
    street: 'Șos. Petricani nr. 24',
    sector: 'sector 2, București',
    phones: [phone('0766 773 511'), phone('021 242 08 08')],
    email: 'autovariant@anvelopenoi.ro',
    map: map('Șoseaua Petricani 24, București'),
    hours: {
      week: [...Array(5).fill(['09:00', '21:00']), ['09:00', '18:00'], null],
      special: { periods: [] },
    },
    services: [
      'Geometrie direcție',
      'Mecanică auto',
      'Vânzări anvelope și jante',
      'Echilibrat roți',
      'Presiune cu azot',
      'Roluit jante tablă',
      'Îndreptat jante aliaj',
    ],
  },
]
