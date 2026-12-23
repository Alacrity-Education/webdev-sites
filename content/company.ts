/** Contact data from https://kargoexpress.ro/contact.html, read on 23 December 2026. */
export const OFFICIAL = 'https://kargoexpress.ro/'
export const MOBILE = '0745 572 945'
export const LANDLINE = '0254 611 737'
export const MOBILE_TM = '0755 749 822'
export const EMAIL = 'office@kargoexpress.ro'
export const REG = 'J20/1233/2004'
export const CUI = 'RO 16690667'

/** Pins of the map on the firm's own contact page. */
const pin = (at: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(at)}`
export const BRAD = {
  street: 'Str. I. Bocăescu nr. 3', town: '335200 Brad, jud. Hunedoara', map: pin('46.126192,22.793734'),
}
export const TIMISOARA = {
  street: 'Splaiul Tudor Vladimirescu nr. 33', detail: 'incinta Grafoprint, et. 1',
  town: '300185 Timișoara, jud. Timiș', map: pin('45.746519,21.208720'),
}

/** In the order of the firm's page "Despre noi". The map in public/brand/harta-rute.svg shows the same list. */
export const COUNTRIES = [
  'Germania', 'Franța', 'Italia', 'Spania', 'Anglia', 'Austria', 'Olanda',
  'Belgia', 'Luxemburg', 'Slovenia', 'Portugalia', 'Elveția', 'Ungaria',
]

/** The year of the newest content on the firm's pages: fleet, routes and services. */
export const AS_OF = '2011'
