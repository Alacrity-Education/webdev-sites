import type { Hours } from './dates'

/** Facts from https://mvauto.ro/, read on 23 December 2026. */
export type Phone = { show: string; href: string; who: string }
const phone = (show: string, who: string): Phone => ({ show, who, href: `tel:+4${show.replace(/\D/g, '')}` })
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const official = 'https://mvauto.ro/'
export const email = 'msivauto@yahoo.com'

/** The same at both stations. Nothing is published for Sunday. */
const hours: Hours = {
  week: [...Array(5).fill(['08:00', '20:00']), ['08:00', '14:00'], null],
  special: { periods: [] },
}

export type Station = { id: string; street: string; number: string; town: string; phones: [Phone, Phone]; hours: Hours; map: string }

export const stations: Station[] = [
  {
    id: 'oasului',
    street: 'Str. Oașului',
    number: '293',
    town: '400645 Cluj-Napoca',
    phones: [phone('0745 392 594', 'Vali'), phone('0758 053 163', 'Sergiu')],
    hours,
    map: map('Strada Oașului 293, Cluj-Napoca'),
  },
  {
    id: 'voievod',
    street: 'Str. A. V. Voievod',
    number: '55',
    town: 'Cluj-Napoca',
    phones: [phone('0744 564 877', 'Mugur'), phone('0755 146 796', 'Dragoș')],
    hours,
    map: map('Strada Alexandru Vaida Voevod 55, Cluj-Napoca'),
  },
]
