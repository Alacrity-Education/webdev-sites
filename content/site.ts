/** Company facts, all from https://www.denisalex.ro (sidebar and contact page), read on 22 December 2026. */
export type Lang = 'ro' | 'en'

export const OFFICIAL = 'https://www.denisalex.ro/'
export const PRIVACY = `${OFFICIAL}politica-de-confidentialitate/`
export const EMAIL = 'contact@denisalex.ro'
export const PHONES = {
  /** "Servicii Funerare" */
  funeral: ['0722 607 548', '0740 244 469'],
  /** "Monumente Funerare" */
  monuments: ['0722 983 927'],
  /** "Tel": the site does not say which office they reach */
  landline: ['0256 283 327', '0256 424 273'],
} as const

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const ADDRESSES = {
  eroilor: { street: 'Calea Sever Bocu nr. 25', post: '300288 Timișoara', map: map('Calea Sever Bocu 25, Timișoara') },
  sagului: { street: 'Blvd. 16 Decembrie 1989 nr. 75', post: '300488 Timișoara', map: map('Bulevardul 16 Decembrie 1989 75, Timișoara') },
  stuparilor: { street: 'Strada Stuparilor', post: '300261 Timișoara', map: map('Cimitirul Stuparilor, Strada Stuparilor, Timișoara') },
} as const
export type Place = keyof typeof ADDRESSES
