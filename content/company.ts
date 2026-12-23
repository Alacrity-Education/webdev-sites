/** Facts from https://transdadu.ro/ (home page and contact.html), read on 23 December 2026. */
export const OFFICIAL = 'https://transdadu.ro/'
export const NAME = 'TRANSDADU SRL'
export const PHONE = '0264 598 879' // published as one number for phone and fax
export const EMAIL = 'office@transdadu.ro'
export const STREET = 'Bd. 21 Decembrie 1989, nr. 137, ap. 115'
export const TOWN = 'Cluj-Napoca, jud. Cluj'
export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Bulevardul 21 Decembrie 1989 137, Cluj-Napoca')}`

/** Linked from the firm's own home page. */
export const PHOTO = { src: 'https://transdadu.ro/images/cotton-flower.jpg', width: 726, height: 546, alt: 'Dubă de marfă în mers, văzută din față' }

/** Our suggestion of what helps with an offer: the list on /detalii and the empty lines of the prepared e-mail. */
export const REQUEST: [string, string][] = [
  ['Încărcarea', 'Localitatea și țara de unde pleacă marfa.'],
  ['Descărcarea', 'Localitatea și țara unde trebuie să ajungă.'],
  ['Marfa', 'Ce este și cum e ambalată.'],
  ['Greutatea și dimensiunile', 'Aproximativ, dacă nu le știți exact.'],
  ['Data', 'Când poate fi încărcată și până când trebuie livrată.'],
]
