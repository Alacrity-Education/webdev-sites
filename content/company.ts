/** Contact data from daromeurosat.ro/contact_ro.html. */
export const OFFICIAL = 'https://daromeurosat.ro/'
export const NAME = 'Darom Eurosat'
export const STREET = 'Str. Ion Ionescu de la Brad nr. 1'
export const PHONE = '0248 274 992'
export const FAX = '0248 270 400'
export const MOBILE = '0744 523 975'
export const EMAIL = 'office@daromeurosat.ro'

const order = [
  'Bună ziua,',
  '',
  'Încărcare (localitate, dată):',
  'Descărcare (localitate, dată):',
  'Marfă, greutate, dimensiuni:',
  'Tip de camion sau condiții speciale:',
  'Telefon de contact:',
].join('\r\n')
/** Opens an e-mail with the headings of a transport order; nothing is sent from this site. */
export const ORDER = `mailto:${EMAIL}?subject=${encodeURIComponent('Comandă de transport')}&body=${encodeURIComponent(order)}`
