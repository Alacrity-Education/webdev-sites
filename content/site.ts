/** Company facts, all from the pages of http://rianacom.ro/, read on 23 December 2026. */
export const OFFICIAL = 'http://rianacom.ro'
export const READ_ON = '23 decembrie 2026'
/** Shown under "Comenzi la:" at the top of every official page. */
export const PHONES = ['0742 578 187', '0744 520 398'] as const
/** Owner line at the foot of every official page. */
export const COMPANY = { name: 'RIANA COM S.R.L.', cif: 'RO8157087', reg: 'J32/63/1996' } as const
export const OFFICIAL_PAGES = {
  contact: `${OFFICIAL}/i/detalii-de-contact/100/`,
  buy: `${OFFICIAL}/i/cum-cumpar/101/`,
  handles: `${OFFICIAL}/manere-sicriu/`,
} as const
