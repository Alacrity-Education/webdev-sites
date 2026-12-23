/** Contact data from labirintcom.ro. */
export const OFFICIAL = 'https://labirintcom.ro/'
export const ORDER_FORM = 'https://labirintcom.ro/precomanda.php'
export const CLIENT_LOGIN = 'https://labirintcom.ro/acces_clienti.php'
export const NAME = 'Labirint Com'
export const LEGAL = 'SC Labirint Com SRL'
export const STREET = 'Strada Principală nr. 50'
export const TOWN = '727255 Frătăuții Vechi, județul Suceava'
export const EMAIL = 'labirintcom@labirintcom.ro'
export const DIRECTOR = 'Minodor Popa'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Fr%C4%83t%C4%83u%C8%9Bii%20Vechi%2C%20Suceava'

export type Dept = { name: string; phones: { n: string; kind: string }[]; email: string }
const land = (n: string) => ({ n, kind: 'Telefon / fax' })
export const TRANSPORT_LAND = '0230 411 636'
export const TRANSPORT_MOBILE = '0740 109 227'
export const ADMIN = '0230 411 676'
export const depts = {
  transport: { name: 'Transport', phones: [land(TRANSPORT_LAND), { n: TRANSPORT_MOBILE, kind: 'Mobil' }], email: 'transport@labirintcom.ro' },
  service: { name: 'Piese auto și service', phones: [land('0230 411 626')], email: 'service@labirintcom.ro' },
  paint: { name: 'Vopsitorie', phones: [{ n: ADMIN, kind: 'Telefon' }], email: 'vopsitorie@labirintcom.ro' },
  itp: { name: 'ITP', phones: [{ n: ADMIN, kind: 'Telefon' }], email: 'service@labirintcom.ro' },
  admin: { name: 'Administrație', phones: [land(ADMIN)], email: 'contabilitate@labirintcom.ro' },
  // Fuel and construction have no phone of their own.
  office: { name: 'Pentru comenzi și oferte', phones: [{ n: ADMIN, kind: 'Administrație' }], email: EMAIL },
} satisfies Record<string, Dept>
