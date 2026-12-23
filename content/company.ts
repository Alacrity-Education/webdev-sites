export const OFFICIAL = 'http://grigman.ro/'
export const NAME = 'GRIGMAN Spedition'
export const LEGAL = 'S.C. GRIGMAN S.R.L.'
export const STREET = 'Arbore, nr. 1049'
export const TOWN = '727015, județul Suceava'
export const MOBILE = '0740 15 22 22'
export const PHONE = '0372 04 22 22'
export const FAX = '0230 53 95 55'
export const EMAIL = 'manoila@grigman.ro'
export const ADMIN = 'Manoila Ionel Danut'
export const MAP = 'https://www.openstreetmap.org/search?query=Arbore%2C%20Suceava'

/** What a transport request should contain; also the text of the prepared e-mail. */
export const REQUEST = [
  'Locul de încărcare',
  'Locul de descărcare',
  'Marfa: ce este, greutate, dimensiuni sau număr de paleți',
  'Data încărcării',
  'Un număr de telefon la care vă putem suna',
]
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de transport')}&body=${encodeURIComponent(
  `Bună ziua,\r\n\r\nVă rog o ofertă pentru următorul transport.\r\n\r\n${REQUEST.map((r) => `${r}: `).join('\r\n')}\r\n`,
)}`
