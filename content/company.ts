/** Contact data shown on every page of nordikgroup.ro. */
export const OFFICIAL = 'https://nordikgroup.ro/'
/** The company's own English page. */
export const ENGLISH = 'https://nordikgroup.ro/index-en.html'
export const LEGAL = 'Nordik Group SRL'
export const STREET = 'Str. Cireașov nr. 35'
export const TOWN = 'Slatina, județul Olt'
export const PHONE = '0744 607 212'
export const FAX = '0249 435 590'
export const EMAIL = 'office@nordikgroup.ro'
export const REGISTER = 'J28/221/2001'
/** Searches the address: the company publishes no exact point. */
export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Cireașov 35, Slatina, Olt')}`
/** The company's own page with phone numbers for forwarding, courier work and Intrastat. */
export const DEPARTMENTS = 'https://nordikgroup.ro/contact.html'

const request = [
  'Bună ziua,',
  '',
  'Serviciul (transport, vamă, Intrastat sau curierat):',
  'Marfa, greutatea și dimensiunile:',
  'De unde pleacă și unde ajunge:',
  'Data:',
  'Firma și telefonul de contact:',
].join('\r\n')
/** Opens an e-mail with the headings of a request; nothing is sent from this site. */
export const REQUEST = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(request)}`
